import { access, readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { deriveLicenceStatus, parseDayFirstDate } from '../scripts/lib/nigeria-licence-data.mjs'
import { filterLicenceRecords, nigeriaLicenceRecords, nigeriaLicenceSummary, sortLicenceRecords } from '../src/data/nigeria-licences'

describe('Nigeria licence transformation', () => {
  it('reconciles every source record without silent deduplication', () => {
    expect(nigeriaLicenceSummary.sourceRowCount).toBe(376)
    expect(nigeriaLicenceRecords).toHaveLength(376)
    expect(nigeriaLicenceSummary.groupedCompanyCount).toBe(368)
    expect(nigeriaLicenceSummary.skippedRecordCount).toBe(0)
  })

  it('preserves the six source categories and their counts', () => {
    expect(nigeriaLicenceSummary.categoryCounts).toEqual({ A2P: 2, 'VAS Aggregator': 40, 'Value Added Services CCS': 18, 'Value Added Services CDS': 2, 'Value Added Services SCN': 304, 'Value Added Services SNS': 10 })
  })

  it('derives status against the fixed date and 180-day boundary', () => {
    expect(deriveLicenceStatus('2026-07-20')).toBe('expired')
    expect(deriveLicenceStatus('2026-07-21')).toBe('expires-soon')
    expect(deriveLicenceStatus('2027-01-17')).toBe('expires-soon')
    expect(deriveLicenceStatus('2027-01-18')).toBe('active')
    expect(deriveLicenceStatus(null)).toBe('unknown')
    expect(nigeriaLicenceSummary.statusCounts).toEqual({ active: 350, 'expires-soon': 26, expired: 0, unknown: 0 })
  })

  it('parses day-first dates and rejects malformed dates', () => {
    expect(parseDayFirstDate('31/01/2031')).toBe('2031-01-31')
    expect(parseDayFirstDate('31/02/2031')).toBeNull()
    expect(nigeriaLicenceSummary.malformedDateCount).toBe(0)
  })

  it('supports company search, category and empty-state filtering', () => {
    expect(filterLicenceRecords(nigeriaLicenceRecords, { query: 'Mobinius' })).toHaveLength(1)
    expect(filterLicenceRecords(nigeriaLicenceRecords, { category: 'VAS Aggregator' })).toHaveLength(40)
    expect(filterLicenceRecords(nigeriaLicenceRecords, { query: 'not a real Nigerian licensee name' })).toEqual([])
  })

  it('sorts by company and licence dates', () => {
    const sample = nigeriaLicenceRecords.slice(0, 10)
    const alphabetical = sortLicenceRecords(sample)
    expect(alphabetical[0].companyName.localeCompare(alphabetical.at(-1).companyName)).toBeLessThan(0)
    const expiry = sortLicenceRecords(sample, 'expiry-asc').map((record) => record.expiryDate)
    expect(expiry).toEqual([...expiry].sort())
  })

  it('does not expose raw address or contact fields', () => {
    const keys = new Set(nigeriaLicenceRecords.flatMap((record) => Object.keys(record)))
    expect([...keys].some((key) => /address|phone|email/i.test(key))).toBe(false)
  })
})

describe('Nigeria route sources', () => {
  const routes = ['index', 'how-it-works', 'ncc-licensing', 'vas-companies', 'choosing-a-partner', 'contracts-payments', 'market-entry-checklist']
  it('defines each route exactly once', async () => {
    await Promise.all(routes.map((route) => access(new URL(`../src/pages/markets/nigeria/${route}.astro`, import.meta.url))))
    const dynamic = await readFile(new URL('../src/pages/markets/[slug].astro', import.meta.url), 'utf8')
    expect(dynamic).toContain("market.slug !== 'nigeria'")
  })

  it('directs directory users to the NCC for current licence information', async () => {
    const directory = await readFile(new URL('../src/pages/markets/nigeria/vas-companies.astro', import.meta.url), 'utf8')
    expect(directory).toContain('https://ncc.gov.ng/')
    expect(directory).toContain('most up-to-date licence information')
    expect(directory).toContain('not a live register')
  })
})
