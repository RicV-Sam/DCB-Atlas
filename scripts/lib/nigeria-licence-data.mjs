export const REFERENCE_DATE = '2026-07-21'
export const EXPIRY_SOON_DAYS = 180

export const parseCsv = (input) => {
  const rows = []
  let row = []
  let value = ''
  let quoted = false

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index]
    const next = input[index + 1]
    if (character === '"' && quoted && next === '"') {
      value += '"'
      index += 1
    } else if (character === '"') {
      quoted = !quoted
    } else if (character === ',' && !quoted) {
      row.push(value)
      value = ''
    } else if ((character === '\n' || character === '\r') && !quoted) {
      if (character === '\r' && next === '\n') index += 1
      row.push(value)
      if (row.some((cell) => cell !== '')) rows.push(row)
      row = []
      value = ''
    } else {
      value += character
    }
  }
  if (value || row.length) {
    row.push(value)
    rows.push(row)
  }
  return rows
}

export const parseDayFirstDate = (value) => {
  if (!value) return null
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim())
  if (!match) return null
  const [, day, month, year] = match
  const iso = `${year}-${month}-${day}`
  const date = new Date(`${iso}T00:00:00Z`)
  return Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== iso ? null : iso
}

export const deriveLicenceStatus = (expiryDate, referenceDate = REFERENCE_DATE) => {
  if (!expiryDate) return 'unknown'
  const expiry = new Date(`${expiryDate}T00:00:00Z`)
  const reference = new Date(`${referenceDate}T00:00:00Z`)
  if (Number.isNaN(expiry.valueOf()) || Number.isNaN(reference.valueOf())) return 'unknown'
  if (expiry < reference) return 'expired'
  const soonBoundary = new Date(reference)
  soonBoundary.setUTCDate(soonBoundary.getUTCDate() + EXPIRY_SOON_DAYS)
  return expiry <= soonBoundary ? 'expires-soon' : 'active'
}
