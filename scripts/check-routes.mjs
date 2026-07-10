import { access, readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

const routes = ['/', '/markets/', '/markets/south-africa/', '/resources/', '/resources/what-is-direct-carrier-billing/', '/glossary/', '/glossary/direct-carrier-billing/', '/insights/', '/insights/google-visual-advertising-mobile-vas/', '/news/', '/news/boku-data-ai-leadership-function/', '/companies/boku/', '/jobs/', '/authors/riccardo-vallaro/', '/methodology/', '/corrections/', '/about/']
const failures = []
for (const route of routes) {
  const file = route === '/' ? path.resolve('dist/index.html') : path.resolve('dist', route.replace(/^\//, ''), 'index.html')
  try { await access(file); const html = await readFile(file, 'utf8'); if (!html.includes('<title>') || !html.includes('rel="canonical"')) failures.push(`${route}: metadata missing`) } catch { failures.push(`${route}: output missing`) }
}

const htmlFiles = []
const walk = async (directory) => {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name)
    if (entry.isDirectory()) await walk(target)
    else if (entry.name.endsWith('.html')) htmlFiles.push(target)
  }
}
await walk(path.resolve('dist'))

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
