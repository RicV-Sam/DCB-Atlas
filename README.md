# DCB Atlas

DCB Atlas is an authority-first, evidence-aware reference for mobile value-added services, direct carrier billing, mobile payments, operator partnerships, industry news, and specialist employment.

The public site is statically generated with Astro. React is used only for search and filtering islands. Sanity Studio is the editorial system; versioned local data remains as a build-safe fallback until Sanity credentials are configured.

## Local development

```bash
npm install --legacy-peer-deps
npm run dev
```

The default base path is `/DCB-Atlas/`. To run at the domain root:

```powershell
$env:PUBLIC_BASE_PATH='/'
npm run dev
```

Quality commands:

```bash
npm run lint
npm run test
npm run build
npm run check:routes
```

`npm run validate` runs the complete local quality gate.

## Publishing with Sanity

1. Create a Sanity project and production dataset.
2. Copy `.env.example` to `.env.local` and add the project ID and dataset. Do not commit tokens.
3. Run `npm run studio` to open the editorial studio.
4. Deploy the studio with `npm run studio:deploy` when the project ID is configured.
5. Add a Sanity webhook that sends a GitHub `repository_dispatch` event of type `sanity-published` to rebuild the static site after publication.

The Studio includes schemas for authors, articles, guides, companies, source references, unpublished news candidates, approved news items, and jobs. Draft Sanity documents are excluded because the public client uses the published perspective.

Required GitHub configuration:

- Variable `PUBLIC_SITE_ORIGIN` — currently `https://ricv-sam.github.io`; change to `https://dcbatlas.com` when the custom domain is enabled.
- Variable `PUBLIC_BASE_PATH` — currently `/DCB-Atlas`; change to `/` for the custom domain.
- Variables `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET`.
- Secret `SANITY_WRITE_TOKEN` with create access for unpublished news candidates.

## Editorial and evidence architecture

- `src/content/editorial.js` provides build-safe published content fallbacks.
- `src/data/market-evidence.js` controls market evidence states, public citations, review dates, and score suppression.
- AI research files may support discovery but are never shown as public primary sources.
- A market score is withheld until all five scoring dimensions have citations and a named score review.
- Research-pending market pages are generated for directory completeness, carry `noindex`, and are filtered from the sitemap.

## News monitoring

`npm run discover:news` checks configured first-party sources, discovers permitted RSS/Atom feeds, deduplicates candidates by canonical URL, and creates unpublished Sanity candidates when credentials are present. It never publishes news automatically.

Source configuration lives in `data/news-sources.json`. Health output is written to `data/health/news-sources.json` and uploaded by the scheduled GitHub workflow.

## Jobs

The v1 jobs board links directly to employer application pages and stores no applicant data. `npm run check:jobs` excludes expired listings and checks active application URLs. Only approved, unexpired jobs are generated and receive `JobPosting` structured data.

## Deployment

GitHub Actions builds and deploys the contents of `dist/`. Astro emits real `index.html` files for every public route, so direct links and refreshes return HTTP 200 instead of depending on SPA recovery.
