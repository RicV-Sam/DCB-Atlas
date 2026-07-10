export const SITE_NAME = 'DCB Atlas'
export const DEFAULT_ORIGIN = 'https://ricv-sam.github.io'

export const normalizeBase = (value = import.meta.env.BASE_URL) => {
  const trimmed = value.replace(/\/+$/, '')
  return trimmed === '' ? '' : trimmed
}

export const withBase = (path = '/') => {
  if (/^(https?:|mailto:|#)/.test(path)) return path
  const base = normalizeBase()
  const clean = path.startsWith('/') ? path : `/${path}`
  if (clean === '/') return `${base}/`
  return `${base}${clean}`.replace(/\/{2,}/g, '/')
}

export const canonicalUrl = (path = '/') => {
  const origin = import.meta.env.PUBLIC_SITE_ORIGIN ?? DEFAULT_ORIGIN
  return new URL(withBase(path), origin).toString()
}

export const formatDate = (value) =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value))
