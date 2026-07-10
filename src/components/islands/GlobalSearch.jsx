import { useMemo, useState } from 'react'
import PropTypes from 'prop-types'

export function GlobalSearch({ items, base = '' }) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (value.length < 2) return []
    return items.filter((item) => `${item.title} ${item.summary} ${item.type}`.toLowerCase().includes(value)).slice(0, 8)
  }, [items, query])

  const hrefFor = (path) => `${base}${path}`.replace(/\/{2,}/g, '/')

  return (
    <div className="relative">
      <label htmlFor="global-search" className="sr-only">Search DCB Atlas</label>
      <input id="global-search" className="atlas-input py-4 text-base" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search markets, analysis, companies, news, jobs and terms" autoComplete="off" />
      {query.trim().length >= 2 ? (
        <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-[22px] border border-[#12354a]/10 bg-[#fffdf8] shadow-2xl" role="region" aria-live="polite" aria-label="Search results">
          {results.length ? results.map((item) => (
            <a key={`${item.type}-${item.path}`} href={hrefFor(item.path)} className="block border-b border-[#12354a]/8 px-5 py-4 last:border-0 hover:bg-[#f4ecde]">
              <span className="atlas-eyebrow">{item.type}</span>
              <span className="mt-1 block font-semibold text-[#0d1b24]">{item.title}</span>
              <span className="mt-1 block text-sm text-[#526875]">{item.summary}</span>
            </a>
          )) : <p className="px-5 py-4 text-sm text-[#526875]">No matching Atlas content yet.</p>}
        </div>
      ) : null}
    </div>
  )
}

GlobalSearch.propTypes = { items: PropTypes.arrayOf(PropTypes.object).isRequired, base: PropTypes.string }
