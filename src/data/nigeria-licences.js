import records from './nigeria-licence-records.json'
import summary from './nigeria-licence-summary.json'

export { records as nigeriaLicenceRecords, summary as nigeriaLicenceSummary }

export const licenceStatusLabels = {
  active: 'Active',
  'expires-soon': 'Expires soon',
  expired: 'Expired',
  unknown: 'Unclear',
}

export const formatLicenceDate = (value) => {
  if (!value) return 'Unknown'
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}

export const filterLicenceRecords = (items, { query = '', category = 'all', status = 'all' } = {}) => {
  const normalized = query.trim().toLocaleLowerCase('en-GB')
  return items.filter((record) => {
    const matchesQuery = !normalized || record.companyName.toLocaleLowerCase('en-GB').includes(normalized)
    return matchesQuery && (category === 'all' || record.category === category) && (status === 'all' || record.status === status)
  })
}

export const sortLicenceRecords = (items, sort = 'company-asc') => [...items].sort((left, right) => {
  if (sort === 'commencement-asc' || sort === 'commencement-desc') {
    const direction = sort.endsWith('desc') ? -1 : 1
    return direction * ((left.commencementDate ?? '9999-99-99').localeCompare(right.commencementDate ?? '9999-99-99')) || left.companyName.localeCompare(right.companyName)
  }
  if (sort === 'expiry-asc' || sort === 'expiry-desc') {
    const direction = sort.endsWith('desc') ? -1 : 1
    return direction * ((left.expiryDate ?? '9999-99-99').localeCompare(right.expiryDate ?? '9999-99-99')) || left.companyName.localeCompare(right.companyName)
  }
  return left.companyName.localeCompare(right.companyName)
})
