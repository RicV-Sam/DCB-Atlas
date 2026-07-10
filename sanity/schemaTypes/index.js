import { defineArrayMember, defineField, defineType } from 'sanity'

const slugField = defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (rule) => rule.required() })
const seoFields = [
  defineField({ name: 'seoTitle', title: 'SEO title', type: 'string', validation: (rule) => rule.max(65) }),
  defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 3, validation: (rule) => rule.max(165) }),
  defineField({ name: 'socialImage', title: 'Social image', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', title: 'Alt text', type: 'string' }] }),
]

const sourceReference = defineType({
  name: 'sourceReference', title: 'Source reference', type: 'object',
  fields: [
    defineField({ name: 'publisher', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'url', type: 'url', validation: (rule) => rule.required() }),
    defineField({ name: 'sourceType', type: 'string', options: { list: ['regulator', 'operator', 'industry-body', 'company', 'research', 'other'] }, validation: (rule) => rule.required() }),
    defineField({ name: 'publishedAt', type: 'date' }), defineField({ name: 'accessedAt', type: 'date', validation: (rule) => rule.required() }),
    defineField({ name: 'claims', type: 'array', of: [{ type: 'string' }], validation: (rule) => rule.min(1) }),
    defineField({ name: 'scope', type: 'string' }), defineField({ name: 'reviewer', type: 'reference', to: [{ type: 'author' }] }),
    defineField({ name: 'reviewedAt', type: 'date' }), defineField({ name: 'confidence', type: 'string', options: { list: ['high', 'medium-high', 'medium', 'low'] } }),
    defineField({ name: 'status', type: 'string', options: { list: ['current', 'background', 'superseded', 'needs-review'] } }),
  ],
})

const portableBody = defineField({
  name: 'body', title: 'Body', type: 'array',
  of: [defineArrayMember({ type: 'block' }), defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', validation: (rule) => rule.required() }, { name: 'caption', type: 'string' }] })],
  validation: (rule) => rule.required(),
})

const author = defineType({ name: 'author', title: 'Authors', type: 'document', fields: [
  defineField({ name: 'name', type: 'string', validation: (rule) => rule.required() }), slugField,
  defineField({ name: 'role', type: 'string' }), defineField({ name: 'bio', type: 'text', rows: 5 }),
  defineField({ name: 'expertise', type: 'array', of: [{ type: 'string' }] }), defineField({ name: 'disclosure', type: 'text', rows: 4 }),
  defineField({ name: 'photo', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string' }] }),
] })

const category = defineType({ name: 'category', title: 'Categories', type: 'document', fields: [defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }), slugField, defineField({ name: 'description', type: 'text' })] })

const article = defineType({ name: 'article', title: 'Articles', type: 'document', fields: [
  defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }), slugField,
  defineField({ name: 'summary', type: 'text', rows: 4, validation: (rule) => rule.required().max(240) }),
  defineField({ name: 'heroImage', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', validation: (rule) => rule.required() }] }),
  portableBody, defineField({ name: 'author', type: 'reference', to: [{ type: 'author' }], validation: (rule) => rule.required() }),
  defineField({ name: 'publishedAt', type: 'datetime', validation: (rule) => rule.required() }), defineField({ name: 'updatedAt', type: 'datetime' }), defineField({ name: 'reviewedAt', type: 'datetime' }),
  defineField({ name: 'editorialType', type: 'string', options: { list: ['expert-analysis', 'reported-analysis', 'opinion', 'explainer'] }, validation: (rule) => rule.required() }),
  defineField({ name: 'categories', type: 'array', of: [{ type: 'reference', to: [{ type: 'category' }] }] }),
  defineField({ name: 'citations', type: 'array', of: [{ type: 'sourceReference' }] }), defineField({ name: 'disclosure', type: 'text' }), ...seoFields,
] })

const guide = defineType({ name: 'guide', title: 'Guides', type: 'document', fields: [
  defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }), slugField,
  defineField({ name: 'summary', type: 'text', validation: (rule) => rule.required() }), portableBody,
  defineField({ name: 'reviewedAt', type: 'date', validation: (rule) => rule.required() }), defineField({ name: 'citations', type: 'array', of: [{ type: 'sourceReference' }] }), ...seoFields,
] })

const company = defineType({ name: 'company', title: 'Companies', type: 'document', fields: [
  defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }), slugField,
  defineField({ name: 'summary', type: 'text' }), defineField({ name: 'website', type: 'url', validation: (rule) => rule.required() }),
  defineField({ name: 'newsUrl', type: 'url' }), defineField({ name: 'careersUrl', type: 'url' }), defineField({ name: 'region', type: 'string' }),
  defineField({ name: 'focus', type: 'array', of: [{ type: 'string' }] }),
] })

const newsCandidate = defineType({ name: 'newsCandidate', title: 'News candidates', type: 'document', fields: [
  defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
  defineField({ name: 'canonicalUrl', type: 'url', validation: (rule) => rule.required() }), defineField({ name: 'source', type: 'string', validation: (rule) => rule.required() }),
  defineField({ name: 'company', type: 'reference', to: [{ type: 'company' }] }), defineField({ name: 'originalDate', type: 'date' }), defineField({ name: 'discoveredAt', type: 'datetime' }),
  defineField({ name: 'sourceCheck', type: 'string', options: { list: ['pending', 'passed', 'failed'] }, initialValue: 'pending' }),
] })

const newsItem = defineType({ name: 'newsItem', title: 'Approved news', type: 'document', fields: [
  defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }), slugField,
  defineField({ name: 'sourceUrl', type: 'url', validation: (rule) => rule.required() }), defineField({ name: 'source', type: 'string', validation: (rule) => rule.required() }),
  defineField({ name: 'company', type: 'reference', to: [{ type: 'company' }], validation: (rule) => rule.required() }), defineField({ name: 'originalDate', type: 'date', validation: (rule) => rule.required() }),
  defineField({ name: 'discoveredAt', type: 'date', validation: (rule) => rule.required() }), defineField({ name: 'reviewedAt', type: 'date', validation: (rule) => rule.required() }),
  defineField({ name: 'region', type: 'string' }), defineField({ name: 'topics', type: 'array', of: [{ type: 'string' }], validation: (rule) => rule.min(1) }),
  defineField({ name: 'relevance', title: 'Why this matters to VAS/DCB', type: 'text', rows: 4, validation: (rule) => rule.required().min(40) }),
] })

const job = defineType({ name: 'job', title: 'Jobs', type: 'document', fields: [
  defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }), slugField,
  defineField({ name: 'company', type: 'reference', to: [{ type: 'company' }], validation: (rule) => rule.required() }),
  defineField({ name: 'employerUrl', type: 'url', validation: (rule) => rule.required() }), defineField({ name: 'applyUrl', type: 'url', validation: (rule) => rule.required() }),
  defineField({ name: 'description', type: 'text', rows: 6, validation: (rule) => rule.required() }), defineField({ name: 'location', type: 'string', validation: (rule) => rule.required() }),
  defineField({ name: 'remoteType', type: 'string', options: { list: ['onsite', 'hybrid', 'remote'] } }), defineField({ name: 'category', type: 'string' }),
  defineField({ name: 'employmentType', type: 'string', options: { list: ['full-time', 'part-time', 'contract', 'temporary', 'internship'] } }), defineField({ name: 'seniority', type: 'string' }),
  defineField({ name: 'datePosted', type: 'date', validation: (rule) => rule.required() }), defineField({ name: 'validThrough', type: 'date', validation: (rule) => rule.required() }),
  defineField({ name: 'status', type: 'string', options: { list: ['draft', 'approved', 'expired'] }, initialValue: 'draft' }), defineField({ name: 'reviewedAt', type: 'date' }),
] })

export const schemaTypes = [sourceReference, author, category, article, guide, company, newsCandidate, newsItem, job]
