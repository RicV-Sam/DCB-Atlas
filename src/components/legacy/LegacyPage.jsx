import PropTypes from 'prop-types'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ResourcesIndexPage } from '../../pages-legacy/ResourcesIndex'
import { WhatIsDcbPage } from '../../pages-legacy/WhatIsDcb'
import { DcbComplianceBasicsPage } from '../../pages-legacy/DcbComplianceBasics'
import { HowDcbWorksPage } from '../../pages-legacy/HowDcbWorks'
import { PaymentsComparisonPage } from '../../pages-legacy/PaymentsComparison'
import { OperatorRevenueShareModelsPage } from '../../pages-legacy/OperatorRevenueShareModels'
import { GlossaryIndexPage } from '../../pages-legacy/GlossaryIndex'
import { GlossaryTermPage } from '../../pages-legacy/GlossaryTerm'
import { ChromeHttpsHeaderEnrichmentArticle } from '../../pages-legacy/ChromeHttpsHeaderEnrichmentArticle'

const pages = {
  resources: ResourcesIndexPage,
  whatIsDcb: WhatIsDcbPage,
  compliance: DcbComplianceBasicsPage,
  howDcbWorks: HowDcbWorksPage,
  payments: PaymentsComparisonPage,
  revenueShare: OperatorRevenueShareModelsPage,
  glossary: GlossaryIndexPage,
  glossaryTerm: GlossaryTermPage,
  chromeArticle: ChromeHttpsHeaderEnrichmentArticle,
}

export function LegacyPage({ page, path, base = '' }) {
  const Component = pages[page]
  const location = `${base}${path}`.replace(/\/{2,}/g, '/')
  return <MemoryRouter basename={base || undefined} initialEntries={[location]}>
    <Routes><Route path={path} element={<Component />} /></Routes>
  </MemoryRouter>
}

LegacyPage.propTypes = { page: PropTypes.oneOf(Object.keys(pages)).isRequired, path: PropTypes.string.isRequired, base: PropTypes.string }
