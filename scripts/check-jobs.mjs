import { jobs } from '../src/content/editorial.js'

const today = new Date()
const active = jobs.filter((job) => job.status === 'approved' && new Date(job.validThrough) >= today)
const failures = []
for (const job of active) {
  try {
    const response = await fetch(job.applyUrl, { method: 'HEAD', redirect: 'follow', headers: { 'User-Agent': 'DCBAtlasJobMonitor/1.0 (+mailto:briefings@dcbatlas.com)' } })
    if (!response.ok && response.status !== 405) failures.push(`${job.slug}: HTTP ${response.status}`)
  } catch (error) { failures.push(`${job.slug}: ${error.message}`) }
}
console.log(`Checked ${active.length} active jobs; ${failures.length} broken application links.`)
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1 }
