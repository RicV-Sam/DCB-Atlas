import { articles } from '../content/editorial'
import { canonicalUrl } from '../utils/site'

const escapeXml = (value) => String(value).replace(/[<>&'"]/g, (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[character])

export function GET() {
  const items = articles.map((article) => `<item><title>${escapeXml(article.title)}</title><link>${canonicalUrl(`/insights/${article.slug}/`)}</link><guid>${canonicalUrl(`/insights/${article.slug}/`)}</guid><pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate><description>${escapeXml(article.summary)}</description><author>briefings@dcbatlas.com (${escapeXml(article.author.name)})</author></item>`).join('')
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>DCB Atlas Insights</title><link>${canonicalUrl('/insights/')}</link><description>Expert VAS and DCB analysis from DCB Atlas.</description><language>en-gb</language>${items}</channel></rss>`
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
