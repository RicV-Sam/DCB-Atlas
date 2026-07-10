import { useMemo, useState } from 'react'
import PropTypes from 'prop-types'

export function NewsFilters({ items, companies, base = '' }) {
  const [company, setCompany] = useState('all')
  const [topic, setTopic] = useState('all')
  const topics = useMemo(() => [...new Set(items.flatMap((item) => item.topics))].sort(), [items])
  const results = items.filter((item) => (company === 'all' || item.company === company) && (topic === 'all' || item.topics.includes(topic)))
  const name = (slug) => companies.find((item) => item.slug === slug)?.name ?? slug
  const hrefFor = (path) => `${base}${path}`.replace(/\/{2,}/g, '/')
  return <div className="space-y-5">
    <div className="atlas-panel flex flex-col gap-4 p-5 sm:flex-row"><label className="flex-1"><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Company</span><select className="atlas-input" value={company} onChange={(event) => setCompany(event.target.value)}><option value="all">All companies</option>{companies.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label><label className="flex-1"><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Topic</span><select className="atlas-input" value={topic} onChange={(event) => setTopic(event.target.value)}><option value="all">All topics</option>{topics.map((item) => <option key={item} value={item}>{item}</option>)}</select></label></div>
    <div className="grid gap-5 lg:grid-cols-2">{results.map((item) => <article key={item.slug} className="atlas-panel p-6"><div className="flex flex-wrap gap-2"><span className="atlas-chip">{name(item.company)}</span>{item.topics.map((value) => <span key={value} className="atlas-chip">{value}</span>)}</div><h2 className="atlas-title mt-4 text-2xl font-semibold text-[#0d1b24]"><a href={hrefFor(`/news/${item.slug}/`)}>{item.title}</a></h2><p className="mt-4 text-sm leading-7 text-[#526875]">{item.relevance}</p><a className="atlas-link mt-5" href={hrefFor(`/news/${item.slug}/`)}>Read the Atlas relevance note →</a></article>)}</div>
  </div>
}
NewsFilters.propTypes = { items: PropTypes.arrayOf(PropTypes.object).isRequired, companies: PropTypes.arrayOf(PropTypes.object).isRequired, base: PropTypes.string }
