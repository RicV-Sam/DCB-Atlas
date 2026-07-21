import { access, readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

const nigeriaRoutes = ['/markets/nigeria/', '/markets/nigeria/how-it-works/', '/markets/nigeria/ncc-licensing/', '/markets/nigeria/vas-companies/', '/markets/nigeria/choosing-a-partner/', '/markets/nigeria/contracts-payments/', '/markets/nigeria/market-entry-checklist/']
const routes = ['/', '/markets/', '/markets/south-africa/', ...nigeriaRoutes, '/resources/', '/resources/what-is-direct-carrier-billing/', '/glossary/', '/glossary/direct-carrier-billing/', '/insights/', '/insights/google-visual-advertising-mobile-vas/', '/news/', '/news/boku-data-ai-leadership-function/', '/companies/boku/', '/jobs/', '/authors/riccardo-vallaro/', '/methodology/', '/corrections/', '/about/']
const failures = []
const nigeriaTitles = []
const nigeriaDescriptions = []
for (const route of routes) {
  const file = route === '/' ? path.resolve('dist/index.html') : path.resolve('dist', route.replace(/^\//, ''), 'index.html')
  try {
    await access(file)
    const html = await readFile(file, 'utf8')
    if (!html.includes('<title>') || !html.includes('rel="canonical"')) failures.push(`${route}: metadata missing`)
    if (nigeriaRoutes.includes(route)) {
      if (html.includes('noindex')) failures.push(`${route}: unexpectedly noindexed`)
      if (!html.includes('BreadcrumbList')) failures.push(`${route}: breadcrumb schema missing`)
      if (!html.includes('og:title') || !html.includes('twitter:card')) failures.push(`${route}: social metadata missing`)
      const title = html.match(/<title>(.*?)<\/title>/)?.[1]
      const description = html.match(/<meta name="description" content="(.*?)">/)?.[1]
      if (title) nigeriaTitles.push(title)
      if (description) nigeriaDescriptions.push(description)
      for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
        try { JSON.parse(match[1]) } catch { failures.push(`${route}: malformed JSON-LD`) }
      }
      for (const match of html.matchAll(/<img[^>]+src="\/DCB-Atlas\/(assets\/[^"?#]+)"/g)) {
        try { await access(path.resolve('dist', match[1])) } catch { failures.push(`${route}: missing image ${match[1]}`) }
      }
    }
  } catch { failures.push(`${route}: output missing`) }
}
if (new Set(nigeriaTitles).size !== nigeriaRoutes.length) failures.push('Nigeria pages: titles are not unique')
if (new Set(nigeriaDescriptions).size !== nigeriaRoutes.length) failures.push('Nigeria pages: meta descriptions are not unique')

const htmlFiles = []
const walk = async (directory) => {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name)
    if (entry.isDirectory()) await walk(target)
    else if (entry.name.endsWith('.html')) htmlFiles.push(target)
  }
}
await walk(path.resolve('dist'))

const sitemapFiles = (await readdir(path.resolve('dist'))).filter((name) => name.startsWith('sitemap-') && name.endsWith('.xml'))
const sitemap = (await Promise.all(sitemapFiles.map((name) => readFile(path.resolve('dist', name), 'utf8')))).join('\n')
for (const route of nigeriaRoutes) if (!sitemap.includes(route)) failures.push(`${route}: sitemap entry missing`)

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8')
  const links = [...html.matchAll(/href="(\/DCB-Atlas\/[^"?#]*)/g)].map((match) => match[1])
  for (const href of links) {
    const relative = href.replace(/^\/DCB-Atlas\/?/, '')
    if (!relative || relative.startsWith('_astro/') || relative.startsWith('assets/') || /\.[a-z0-9]+$/i.test(relative)) continue
    const target = path.resolve('dist', relative, 'index.html')
    try { await access(target) } catch { failures.push(`${path.relative('dist', file)}: broken internal link ${href}`) }
  }
}

console.log(`Checked ${routes.length} critical routes and internal links across ${htmlFiles.length} HTML files.`)
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1 }
