import process from 'node:process'
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

const repository = process.env.GITHUB_PAGES_BASE?.replace(/^\/+|\/+$/g, '')
const base = process.env.PUBLIC_BASE_PATH ?? (repository ? `/${repository}` : '/DCB-Atlas')
const site = process.env.PUBLIC_SITE_ORIGIN ?? 'https://ricv-sam.github.io'
const publishableMarkets = ['/markets/south-africa/', '/markets/nigeria/', '/markets/kenya/', '/markets/egypt/', '/markets/morocco/']

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/markets/') || page.endsWith('/markets/') || publishableMarkets.some((path) => page.includes(path)) })],
  vite: {
    plugins: [tailwindcss()],
  },
})
