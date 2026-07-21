import { useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import { filterLicenceRecords, formatLicenceDate, licenceStatusLabels, sortLicenceRecords } from '../../data/nigeria-licences'

const PAGE_SIZE = 30

export function NigeriaLicenceDirectory({ records }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [sort, setSort] = useState('company-asc')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const categories = useMemo(() => [...new Set(records.map((record) => record.category))].sort(), [records])
  const companyCounts = useMemo(() => records.reduce((counts, record) => ({ ...counts, [record.companyName]: (counts[record.companyName] ?? 0) + 1 }), {}), [records])
  const results = useMemo(() => sortLicenceRecords(filterLicenceRecords(records, { query, category, status }), sort), [records, query, category, status, sort])
  const shown = results.slice(0, visible)
  const update = (setter) => (event) => { setter(event.target.value); setVisible(PAGE_SIZE) }

  return <div className="space-y-5">
    <div className="atlas-panel grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <label><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Search company</span><input className="atlas-input" type="search" value={query} onChange={update(setQuery)} placeholder="Legal company name" /></label>
      <label><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Licence category</span><select className="atlas-input" value={category} onChange={update(setCategory)}><option value="all">All categories</option>{categories.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
      <label><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Expiry status</span><select className="atlas-input" value={status} onChange={update(setStatus)}><option value="all">All statuses</option>{Object.entries(licenceStatusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label><span className="mb-2 block text-xs font-semibold uppercase tracking-[.16em] text-[#5b6b73]">Sort</span><select className="atlas-input" value={sort} onChange={update(setSort)}><option value="company-asc">Company A–Z</option><option value="commencement-asc">Commencement earliest</option><option value="commencement-desc">Commencement latest</option><option value="expiry-asc">Expiry earliest</option><option value="expiry-desc">Expiry latest</option></select></label>
    </div>
    <p className="text-sm font-medium text-[#526875]" aria-live="polite">Showing {shown.length} of {results.length} matching licence records ({records.length} total)</p>
    {results.length === 0 ? <div className="atlas-panel p-8 text-center"><h2 className="atlas-title text-2xl font-semibold">No licence records match</h2><p className="mt-2 text-[#526875]">Try a broader company search or reset one of the filters.</p></div> : <div className="grid gap-4 lg:grid-cols-2">
      {shown.map((record) => <article key={record.id} className="atlas-panel p-5">
        <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="atlas-eyebrow">NCC licence record</p><h2 className="atlas-title mt-2 text-2xl font-semibold text-[#0d1b24]">{record.companyName}</h2></div><span className={`atlas-chip ${record.status === 'active' ? 'bg-[#e2f2e9] text-[#1e6546]' : record.status === 'expires-soon' ? 'bg-[#f5ead4] text-[#77531e]' : record.status === 'expired' ? 'bg-[#f7e7e2] text-[#71372e]' : ''}`}>{licenceStatusLabels[record.status]}</span></div>
        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="font-semibold text-[#526875]">Category</dt><dd className="mt-1 text-[#0d1b24]">{record.category}</dd></div><div><dt className="font-semibold text-[#526875]">Possible ecosystem role</dt><dd className="mt-1 text-[#0d1b24]">{record.ecosystemRole ?? 'Unknown'}</dd></div><div><dt className="font-semibold text-[#526875]">Commencement</dt><dd className="mt-1 text-[#0d1b24]">{formatLicenceDate(record.commencementDate)}</dd></div><div><dt className="font-semibold text-[#526875]">Expiry</dt><dd className="mt-1 text-[#0d1b24]">{formatLicenceDate(record.expiryDate)}</dd></div></dl>
        {companyCounts[record.companyName] > 1 && <p className="mt-4 text-xs font-semibold text-[#526875]">This legal name has {companyCounts[record.companyName]} relevant licence records in the supplied dataset.</p>}
        <p className="mt-4 border-t border-[#12354a]/10 pt-4 text-xs leading-6 text-[#6a5150]">Verification required: this record does not prove operator access, active billing, settlement performance, remittance capability or suitability.</p>
      </article>)}
    </div>}
    {visible < results.length && <div className="text-center"><button className="atlas-button-secondary" type="button" onClick={() => setVisible((count) => count + PAGE_SIZE)}>Show more records</button></div>}
  </div>
}

NigeriaLicenceDirectory.propTypes = { records: PropTypes.arrayOf(PropTypes.object).isRequired }
