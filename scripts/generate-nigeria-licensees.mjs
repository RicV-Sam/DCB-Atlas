import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { deriveLicenceStatus, EXPIRY_SOON_DAYS, parseCsv, parseDayFirstDate, REFERENCE_DATE } from './lib/nigeria-licence-data.mjs'

const sourcePath = path.resolve('research/nigeria/nigeria_vas_dcb_relevant_licensees.csv')
const outputPath = path.resolve('src/data/nigeria-licence-records.json')
const summaryPath = path.resolve('src/data/nigeria-licence-summary.json')

const raw = await readFile(sourcePath, 'utf8')
const [headers, ...sourceRows] = parseCsv(raw.replace(/^\uFEFF/, ''))
const records = sourceRows.map((values, index) => Object.fromEntries(headers.map((header, column) => [header, values[column] ?? ''])))
  .map((source, index) => {
    const commencementDate = parseDayFirstDate(source['START DATE'])
    const expiryDate = parseDayFirstDate(source['EXPIRY DATE'])
    return {
      id: `ncc-ng-${String(index + 1).padStart(4, '0')}`,
      companyName: source['COMPANY NAME'],
      category: source.CATEGORY,
      ecosystemRole: source.DCB_ROLE || null,
      licenceNumber: null,
      commencementDate,
      commencementDateOriginal: source['START DATE'] || null,
      expiryDate,
      expiryDateOriginal: source['EXPIRY DATE'] || null,
      status: deriveLicenceStatus(expiryDate),
    }
  })

const statusCounts = Object.fromEntries(['active', 'expires-soon', 'expired', 'unknown'].map((status) => [status, records.filter((record) => record.status === status).length]))
const categoryCounts = Object.fromEntries([...new Set(records.map((record) => record.category))].sort().map((category) => [category, records.filter((record) => record.category === category).length]))
const malformedDateCount = records.filter((record) => (record.commencementDateOriginal && !record.commencementDate) || (record.expiryDateOriginal && !record.expiryDate)).length
const groupedCompanyCount = new Set(records.map((record) => record.companyName)).size
const summary = {
  source: 'Nigerian Communications Commission individual licence list, July 2026 CSV supplied for this implementation.',
  sourceReferenceDate: REFERENCE_DATE,
  expiresSoonWindowDays: EXPIRY_SOON_DAYS,
  sourceRowCount: sourceRows.length,
  relevantRowCount: records.length,
  renderedRecordCount: records.length,
  groupedCompanyCount,
  skippedRecordCount: 0,
  skippedReasons: [],
  malformedDateCount,
  unknownStatusCount: statusCounts.unknown,
  categoryCounts,
  statusCounts,
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(outputPath, `${JSON.stringify(records, null, 2)}\n`)
await writeFile(summaryPath, `${JSON.stringify(summary, null, 2)}\n`)
console.log(JSON.stringify(summary, null, 2))
