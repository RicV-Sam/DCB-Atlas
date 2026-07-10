import { useMemo, useState } from 'react'
import PropTypes from 'prop-types'

const stateLabel = { verified: 'Verified', developing: 'Developing', pending: 'Research pending' }

export function MarketDirectory({ markets, base = '' }) {
  const [query, setQuery] = useState('')
  const [state, setState] = useState('all')
  const [region, setRegion] = useState('all')
  const regions = useMemo(() => [...new Set(markets.map((item) => item.region))].sort(), [markets])
  const results = useMemo(() => markets.filter((market) => {
    const matchesQuery = `${market.country} ${market.region} ${market.operators}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (state === 'all' || market.evidenceState === state) && (region === 'all' || market.region === region)
  }), [markets, query, region, state])
  const hrefFor = (path) => `${base}${path}`.replace(/\/{2,}/g, '/')

  return <div className="space-y-5">
    <div className="atlas-panel grid gap-4 p-5 md:grid-cols-[1fr_14rem_14rem]">
      <label><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Search</span><input className="atlas-input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Country, region or operator" /></label>
      <label><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Evidence</span><select className="atlas-input" value={state} onChange={(event) => setState(event.target.value)}><option value="all">All evidence states</option><option value="verified">Verified</option><option value="developing">Developing</option><option value="pending">Research pending</option></select></label>
      <label><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Region</span><select className="atlas-input" value={region} onChange={(event) => setRegion(event.target.value)}><option value="all">All regions</option>{regions.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
    </div>
    <p className="text-sm font-medium text-[#526875]" aria-live="polite">Showing {results.length} of {markets.length} markets</p>
    <div className="grid gap-4 lg:grid-cols-2">
      {results.map((market) => <article key={market.slug} className="atlas-panel p-5">
        <div className="flex items-start justify-between gap-4"><div><p className="atlas-eyebrow">{market.region}</p><h2 className="atlas-title mt-2 text-2xl font-semibold text-[#0d1b24]">{market.country}</h2></div><span className={`atlas-chip ${market.evidenceState === 'verified' ? 'border-[#2d7a57]/30 bg-[#e2f2e9] text-[#1e6546]' : market.evidenceState === 'developing' ? 'border-[#a87b36]/30 bg-[#f5ead4] text-[#77531e]' : ''}`}>{stateLabel[market.evidenceState]}</span></div>
        <p className="mt-4 text-sm leading-7 text-[#526875]">{market.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">{market.canShowScores ? <><span className="atlas-chip">Market {market.marketScore}/100</span><span className="atlas-chip">Opportunity {market.opportunityScore ?? 'Under review'}</span></> : <span className="atlas-chip">Scores withheld pending evidence</span>}</div>
        <a className="atlas-button-secondary mt-5" href={hrefFor(`/markets/${market.slug}/`)}>Open market record</a>
      </article>)}
    </div>
  </div>
}

MarketDirectory.propTypes = { markets: PropTypes.arrayOf(PropTypes.object).isRequired, base: PropTypes.string }
