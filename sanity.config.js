import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemaTypes/index.js'

export default defineConfig({
  name: 'dcb-atlas',
  title: 'DCB Atlas Editorial Studio',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? 'replace-me',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [deskTool(), visionTool()],
  schema: { types: schemaTypes },
})
