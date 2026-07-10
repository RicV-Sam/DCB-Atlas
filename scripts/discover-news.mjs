import { createHash } from 'node:crypto'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { createClient } from '@sanity/client'

const sources = JSON.parse(await readFile(path.resolve('data/news-sources.json'), 'utf8')).filter((source) => source.active)
const token = process.env.SANITY_WRITE_TOKEN
const projectId = process.env.SANITY_PROJECT_ID
const dataset = process.env.SANITY_DATASET ?? 'production'
const client = token && projectId ? createClient({ projectId, dataset, token, apiVersion: '2026-07-01', useCdn: false }) : null
const now = new Date().toISOString()

const strip = (value = '') => value.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim()
const canonical = (value) => { try { const url = new URL(value); url.hash = ''; ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach((key) => url.searchParams.delete(key)); return url.toString() } catch { return null } }
const hash = (value) => createHash('sha256').update(value).digest('hex').slice(0, 24)
const first = (xml, expression) => strip(xml.match(expression)?.[1])

const discoverFeedUrl = (html, origin) => {
  const match = html.match(/<link[^>]+type=["']application\/(?:rss|atom)\+xml["'][^>]+href=["']([^"']+)["']/i) ?? html.match(/<link[^>]+href=["']([^"']+)["'][^>]+type=["']application\/(?:rss|atom)\+xml["']/i)
  return match ? new URL(match[1], origin).toString() : null
}

const parseFeed = (xml, source) => {
  const blocks = xml.match(/<(?:item|entry)\b[\s\S]*?<\/(?:item|entry)>/gi) ?? []
  return blocks.slice(0, 20).map((block) => {
    const title = first(block, /<title[^>]*>([\s\S]*?)<\/title>/i)
    const link = first(block, /<link[^>]*>([\s\S]*?)<\/link>/i) || block.match(/<link[^>]+href=["']([^"']+)["']/i)?.[1]
    const originalDate = first(block, /<(?:pubDate|published|updated)[^>]*>([\s\S]*?)<\/(?:pubDate|published|updated)>/i)
    const url = canonical(link)
    return title && url ? { _id: `news-candidate-${hash(url)}`, _type: 'newsCandidate', title, canonicalUrl: url, source: source.name, companySlug: source.company, originalDate: originalDate ? new Date(originalDate).toISOString().slice(0, 10) : null, discoveredAt: now, sourceCheck: 'pending' } : null
  }).filter(Boolean)
}

const health = []
const candidates = []
for (const source of sources) {
  try {
    const response = await fetch(source.url, { headers: { 'User-Agent': 'DCBAtlasSourceMonitor/1.0 (+mailto:briefings@dcbatlas.com)' }, redirect: 'follow' })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const html = await response.text()
    const feedUrl = discoverFeedUrl(html, source.url)
    let discovered = []
    if (feedUrl) {
      const feedResponse = await fetch(feedUrl, { headers: { 'User-Agent': 'DCBAtlasSourceMonitor/1.0 (+mailto:briefings@dcbatlas.com)' } })
      if (feedResponse.ok) discovered = parseFeed(await feedResponse.text(), source)
    }
    candidates.push(...discovered)
    health.push({ source: source.id, checkedAt: now, status: 'healthy', httpStatus: response.status, feedUrl, discovered: discovered.length })
  } catch (error) {
    health.push({ source: source.id, checkedAt: now, status: 'failed', error: error.message, discovered: 0 })
  }
}

const uniqueCandidates = [...new Map(candidates.map((item) => [item.canonicalUrl, item])).values()]
if (client) {
  for (const candidate of uniqueCandidates) {
    const company = await client.fetch('*[_type == "company" && slug.current == $slug][0]._id', { slug: candidate.companySlug })
    const { companySlug, ...document } = candidate
    if (company) document.company = { _type: 'reference', _ref: company }
    await client.createIfNotExists(document)
  }
}

const reportDir = path.resolve('data/health')
await mkdir(reportDir, { recursive: true })
await writeFile(path.join(reportDir, 'news-sources.json'), `${JSON.stringify({ checkedAt: now, sanityWriteEnabled: Boolean(client), sources: health, candidates: uniqueCandidates.length }, null, 2)}\n`)
console.log(`Checked ${sources.length} sources; found ${uniqueCandidates.length} feed candidates; ${health.filter((item) => item.status === 'failed').length} failures.`)
if (health.some((item) => item.status === 'failed')) process.exitCode = 2
