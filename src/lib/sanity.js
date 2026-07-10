import { createClient } from '@sanity/client'

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID
const dataset = import.meta.env.PUBLIC_SANITY_DATASET ?? 'production'

export const sanityEnabled = Boolean(projectId)
export const sanityClient = sanityEnabled ? createClient({ projectId, dataset, apiVersion: '2026-07-01', useCdn: true, perspective: 'published' }) : null

export const fetchPublished = async (query, params = {}, fallback = []) => {
  if (!sanityClient) return fallback
  try { return await sanityClient.fetch(query, params) } catch (error) {
    console.warn('Sanity fetch failed; using local content fallback.', error.message)
    return fallback
  }
}
