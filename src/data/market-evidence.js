export const evidenceThresholds = {
  verified: 'At least two current public sources, including one regulator, operator, or recognised industry body; all displayed scores reviewed by a named reviewer.',
  developing: 'At least one credible public source is attached, but commercial, operator, or compliance claims remain incomplete.',
  pending: 'No publishable evidence set yet. The country remains visible for directory completeness only.',
}

export const verifiedMarketEvidence = {
  'south-africa': {
    state: 'verified', checkedAt: '2026-07-10', updatedAt: '2026-07-10', nextReviewAt: '2026-10-10', reviewer: 'Riccardo Vallaro',
    summary: 'A mature, highly governed VAS market with extensive operator and WASP infrastructure. Compliance, transparent pricing, consent evidence, and traffic quality are central to sustainable execution.',
    evidence: [
      { publisher: 'ICASA', title: 'The State of the ICT Sector Report of South Africa – March 2026', url: 'https://www.icasa.org.za/uploads/files/The-State-of-the-ICT-Sector-Report-of-South-Africa-31-March-2026.pdf', sourceType: 'regulator', publishedAt: '2026-03-31', accessedAt: '2026-07-10', claims: ['Mobile market scale and subscription mix'], scope: 'South Africa', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'high', status: 'current' },
      { publisher: 'WASPA', title: 'WASPA Code of Conduct 17.14', url: 'https://waspa.org.za/code-of-conduct/17-14/', sourceType: 'industry-body', publishedAt: '2025-01-01', accessedAt: '2026-07-10', claims: ['VAS advertising, consent, pricing, support, and subscription requirements'], scope: 'South Africa VAS', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'high', status: 'current' },
    ],
  },
  nigeria: {
    state: 'developing', checkedAt: '2026-07-10', updatedAt: '2026-07-10', nextReviewAt: '2026-08-10', reviewer: 'Riccardo Vallaro',
    summary: 'Nigeria combines major subscriber scale with formal VAS licensing and aggregation requirements. Operator-level DCB availability and current commercial terms still require direct validation.',
    evidence: [
      { publisher: 'Nigerian Communications Commission', title: 'Industry Statistics', url: 'https://www.ncc.gov.ng/market-data-reports/industry-statistics', sourceType: 'regulator', publishedAt: null, accessedAt: '2026-07-10', claims: ['Telecommunications market statistics'], scope: 'Nigeria', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'high', status: 'current' },
      { publisher: 'Nigerian Communications Commission', title: 'Value Added Services (Aggregator) Licence', url: 'https://www.ncc.gov.ng/media/1340/view', sourceType: 'regulator', publishedAt: '2019-03-01', accessedAt: '2026-07-10', claims: ['VAS aggregator licensing structure'], scope: 'Nigeria VAS', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'medium-high', status: 'background' },
    ],
  },
  kenya: {
    state: 'verified', checkedAt: '2026-07-10', updatedAt: '2026-07-10', nextReviewAt: '2026-10-10', reviewer: 'Riccardo Vallaro',
    summary: 'A mobile-money-first market with large prepaid scale, strong smartphone adoption, and mature digital-service usage. DCB propositions need to complement rather than imitate wallet behaviour.',
    evidence: [
      { publisher: 'Communications Authority of Kenya', title: 'Sector Statistics Report Q3 2025–2026', url: 'https://www.ca.go.ke/node/270', sourceType: 'regulator', publishedAt: '2026-06-22', accessedAt: '2026-07-10', claims: ['Mobile subscriptions, prepaid mix, smartphones, data, and mobile money'], scope: 'Kenya', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'high', status: 'current' },
      { publisher: 'Communications Authority of Kenya', title: 'Increased adoption of smartphones and network infrastructure drives sector growth', url: 'https://www.ca.go.ke/increased-adoption-smartphones-and-expansion-mobile-network-infrastructure-drive-surge-kenya', sourceType: 'regulator', publishedAt: '2026-06-17', accessedAt: '2026-07-10', claims: ['84.1 million active subscriptions, prepaid dominance, smartphone and mobile-money growth'], scope: 'Kenya', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'high', status: 'current' },
    ],
  },
  egypt: {
    state: 'verified', checkedAt: '2026-07-10', updatedAt: '2026-07-10', nextReviewAt: '2026-10-10', reviewer: 'Riccardo Vallaro',
    summary: 'A large operator market with explicit NTRA rules for mobile value-added services, including advertising, pricing, deductions, notifications, and cancellation.',
    evidence: [
      { publisher: 'National Telecom Regulatory Authority', title: 'Rules and Conditions for Mobile Value-Added Services', url: 'https://www.tra.gov.eg/en/regulations/consumer-manuals-and-tips/rules-and-conditions-for-mobile-value-added-services/', sourceType: 'regulator', publishedAt: null, accessedAt: '2026-07-10', claims: ['MVAS advertising, subscription, charging, notification, and data-protection rules'], scope: 'Egypt MVAS', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'high', status: 'current' },
      { publisher: 'National Telecom Regulatory Authority', title: 'Quality of Services', url: 'https://www.tra.gov.eg/en/consumers/quality-of-services/', sourceType: 'regulator', publishedAt: null, accessedAt: '2026-07-10', claims: ['Licensed mobile operators and quality-monitoring framework'], scope: 'Egypt mobile market', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'high', status: 'current' },
    ],
  },
  morocco: {
    state: 'developing', checkedAt: '2026-07-10', updatedAt: '2026-07-10', nextReviewAt: '2026-08-10', reviewer: 'Riccardo Vallaro',
    summary: 'A well-developed North African mobile market. Public regulator evidence supports market structure, but current operator-level DCB and merchant access still need direct confirmation.',
    evidence: [
      { publisher: 'ANRT', title: 'Telecommunications market observatories', url: 'https://www.anrt.ma/en/observatories', sourceType: 'regulator', publishedAt: null, accessedAt: '2026-07-10', claims: ['Mobile market indicators and operator statistics'], scope: 'Morocco', reviewer: 'Riccardo Vallaro', reviewedAt: '2026-07-10', confidence: 'high', status: 'current' },
    ],
  },
}

export const getEvidenceRecord = (slug) => verifiedMarketEvidence[slug] ?? {
  state: 'pending', checkedAt: null, updatedAt: null, nextReviewAt: null, reviewer: null,
  summary: 'Research pending. This directory record is not yet a decision-ready market profile.', evidence: [],
}

export const canShowScores = (slug) => {
  const record = getEvidenceRecord(slug)
  return record.state === 'verified' && Boolean(record.scoreReview?.reviewedAt && record.scoreReview?.dimensions?.length === 5)
}

export const validateEvidenceRecord = (record) => {
  if (!record || !['verified', 'developing', 'pending'].includes(record.state)) return false
  if (record.state === 'verified') {
    return Boolean(record.reviewer && record.checkedAt && record.evidence?.length >= 2 && record.evidence.some((source) => ['regulator', 'operator', 'industry-body'].includes(source.sourceType)))
  }
  return true
}
