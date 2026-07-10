import { describe, expect, it } from 'vitest'
import { activeJobs, jobs, newsItems } from '../src/content/editorial'
import { canShowScores, getEvidenceRecord, validateEvidenceRecord, verifiedMarketEvidence } from '../src/data/market-evidence'

describe('market evidence rules', () => {
  it('validates every configured evidence record', () => {
    expect(Object.values(verifiedMarketEvidence).every(validateEvidenceRecord)).toBe(true)
  })

  it('keeps legacy scores hidden until a complete score review exists', () => {
    expect(canShowScores('south-africa')).toBe(false)
    expect(canShowScores('kenya')).toBe(false)
  })

  it('defaults unknown markets to pending and no evidence', () => {
    expect(getEvidenceRecord('unreviewed-market')).toMatchObject({ state: 'pending', evidence: [] })
  })
})

describe('news review rules', () => {
  it('has unique canonical source URLs per approved note', () => {
    const urls = newsItems.map((item) => item.sourceUrl)
    expect(new Set(urls).size).toBe(urls.length)
  })

  it('never exposes a news item without a substantive relevance note', () => {
    expect(newsItems.every((item) => item.status !== 'approved' || item.relevance.length >= 40)).toBe(true)
  })
})

describe('job expiry rules', () => {
  it('does not expose expired or unapproved jobs', () => {
    expect(activeJobs.every((job) => job.status === 'approved' && new Date(job.validThrough) >= new Date())).toBe(true)
    expect(activeJobs.length).toBeLessThanOrEqual(jobs.length)
  })
})
