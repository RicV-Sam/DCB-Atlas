/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_ORIGIN?: string
  readonly PUBLIC_BASE_PATH?: string
  readonly PUBLIC_SANITY_PROJECT_ID?: string
  readonly PUBLIC_SANITY_DATASET?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
