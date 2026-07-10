export const author = {
  name: 'Riccardo Vallaro',
  slug: 'riccardo-vallaro',
  role: 'VAS and DCB industry practitioner',
  bio: 'Riccardo writes about mobile value-added services, direct carrier billing, operator partnerships, acquisition, compliance, and sustainable subscriber economics.',
  disclosure: 'Analysis reflects the author’s industry experience and is separated from paid advisory work. Commercial relationships are disclosed where relevant.',
}

export const articles = [
  {
    slug: 'google-visual-advertising-mobile-vas',
    title: 'Google Visual Advertising in Mobile VAS: Beyond the Generic “Download” Banner',
    summary: 'Why VAS acquisition must connect media buying with product marketing, informed consent, usage, retention, and lifetime value.',
    publishedAt: '2026-07-10',
    updatedAt: '2026-07-10',
    reviewedAt: '2026-07-10',
    category: 'Advertising and acquisition',
    author,
    image: '/assets/insights/google-visual-advertising-mobile-vas/hero.png',
  },
  {
    slug: 'chrome-https-msisdn-header-enrichment-dcb-impact',
    title: 'Chrome HTTPS, MSISDN Header Enrichment and DCB: What Operators Need to Know',
    summary: 'How HTTPS-first browsing changes legacy identification assumptions and what operators should measure before conversion drops.',
    publishedAt: '2026-05-13',
    updatedAt: '2026-05-13',
    reviewedAt: '2026-05-13',
    category: 'Identity and network APIs',
    author,
    image: '/assets/insights/chrome-https-msisdn-header-enrichment-dcb-impact/dcb-wake-up-call.png',
  },
]

export const companies = [
  {
    slug: 'bango', name: 'Bango', region: 'Global', focus: ['Subscription bundling', 'Direct carrier billing', 'Alternative payments'],
    website: 'https://bango.com/', newsUrl: 'https://bango.com/news/page/1/', careersUrl: 'https://bango.com/careers/',
    summary: 'A global subscription bundling and alternative-payments company with longstanding direct carrier billing capabilities.',
  },
  {
    slug: 'boku', name: 'Boku', region: 'Global', focus: ['Local payments', 'Direct carrier billing', 'Digital wallets'],
    website: 'https://www.boku.com/', newsUrl: 'https://investors.boku.com/', careersUrl: 'https://www.boku.com/careers/',
    summary: 'A global local-payments network spanning direct carrier billing, digital wallets, and account-to-account methods.',
  },
  {
    slug: 'dimoco', name: 'DIMOCO', region: 'Europe', focus: ['Carrier billing', 'Payment services', 'Identity'],
    website: 'https://www.dimoco.com/', newsUrl: 'https://www.dimoco.com/company/news/', careersUrl: 'https://www.dimoco.com/company/careers/',
    summary: 'A regulated European payments provider with carrier billing, acquiring, and identity capabilities.',
  },
  {
    slug: 'digital-virgo', name: 'Digital Virgo', region: 'Global', focus: ['VAS', 'Mobile monetisation', 'Digital payments'],
    website: 'https://www.digitalvirgo.com/', newsUrl: 'https://www.digitalvirgo.com/newsroom/', careersUrl: 'https://www.digitalvirgo.com/careers/',
    summary: 'A global mobile monetisation, content, payments, and digital-service company operating across multiple regions.',
  },
  {
    slug: 'fonix', name: 'Fonix', region: 'United Kingdom and Ireland', focus: ['Mobile payments', 'Messaging', 'Interactivity'],
    website: 'https://www.fonix.com/', newsUrl: 'https://www.fonix.com/news/', careersUrl: 'https://www.fonix.com/careers/',
    summary: 'A mobile payments and messaging provider serving media, charity, and digital-service organisations.',
  },
]

export const newsItems = [
  {
    slug: 'digital-virgo-sports-fan-experience-africa',
    title: 'Digital Virgo expands its sports fan experience across Africa',
    company: 'digital-virgo', source: 'Digital Virgo Newsroom',
    sourceUrl: 'https://www.digitalvirgo.com/newsroom/beyond-live-scores-digital-virgo-elevates-the-sports-fan-experience-across-africa/',
    originalDate: '2026-07-08', discoveredAt: '2026-07-10', reviewedAt: '2026-07-10',
    region: 'Africa', topics: ['VAS/content', 'operator partnerships'], status: 'approved',
    relevance: 'The announcement shows how operator-distributed VAS is moving beyond basic content access toward interactive, event-led engagement across multiple African markets.',
  },
  {
    slug: 'boku-data-ai-leadership-function',
    title: 'Boku creates a Data and AI leadership function',
    company: 'boku', source: 'Boku Investor News',
    sourceUrl: 'https://investors.boku.com/boku-puts-data-ai-at-the-heart-of-its-next-growth-phase/',
    originalDate: '2026-06-02', discoveredAt: '2026-07-10', reviewedAt: '2026-07-10',
    region: 'Global', topics: ['people/company changes', 'payments'], status: 'approved',
    relevance: 'Data quality and value signals increasingly determine how payment networks optimise routing, merchant performance, and subscriber outcomes.',
  },
  {
    slug: 'dimoco-etennis-padeldome-payments',
    title: 'DIMOCO powers payments for Padeldome on the eTennis platform',
    company: 'dimoco', source: 'DIMOCO News',
    sourceUrl: 'https://www.dimoco.com/company/news/',
    originalDate: '2026-04-21', discoveredAt: '2026-07-10', reviewedAt: '2026-07-10',
    region: 'Europe', topics: ['DCB/payments', 'VAS/content'], status: 'approved',
    relevance: 'It is a useful signal that carrier and alternative payment capabilities are extending into participation-led leisure and mobility-adjacent services.',
  },
  {
    slug: 'bango-market-split-bundle-or-be-bundled',
    title: 'Bango argues the subscription market is splitting around bundling control',
    company: 'bango', source: 'Bango News',
    sourceUrl: 'https://bango.com/news/page/1/',
    originalDate: '2026-04-08', discoveredAt: '2026-07-10', reviewedAt: '2026-07-10',
    region: 'Global', topics: ['VAS/content', 'operator partnerships'], status: 'approved',
    relevance: 'The shift from stand-alone subscriptions to reseller-led bundles changes the role of telcos from connectivity providers to subscription distribution platforms.',
  },
]

export const jobs = []

export const getCompany = (slug) => companies.find((company) => company.slug === slug)
export const approvedNews = newsItems.filter((item) => item.status === 'approved')
export const activeJobs = jobs.filter((job) => job.status === 'approved' && new Date(job.validThrough) >= new Date())
