import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import { extractTextFromLexical } from '@/utilities/extractTextFromLexical'
import type { Page } from '@/payload-types'

type LayoutBlock = Page['layout'][0]

/** Extract searchable text from all page layout blocks */
function extractPageText(layout: LayoutBlock[], maxLen: number): string {
  if (!layout) return ''
  const parts: string[] = []

  for (const block of layout) {
    switch (block.blockType) {
      case 'content':
        if (Array.isArray(block.columns)) {
          for (const col of block.columns) {
            if (col.richText) parts.push(extractTextFromLexical(col.richText, maxLen))
          }
        }
        break
      case 'hero':
        if (Array.isArray(block.slides)) {
          for (const slide of block.slides) {
            if (slide.content) parts.push(extractTextFromLexical(slide.content, maxLen))
          }
        }
        break
      case 'section':
        if (block.heading) parts.push(block.heading)
        if (block.content) parts.push(extractTextFromLexical(block.content, maxLen))
        break
      case 'collapsible':
        if (block.title) parts.push(block.title)
        if (block.content) parts.push(extractTextFromLexical(block.content, maxLen))
        break
      case 'cta':
        if (block.heading) parts.push(block.heading)
        if (block.description) parts.push(block.description)
        break
      case 'heading':
        if (block.text) parts.push(block.text)
        break
      case 'statsBlock':
        if (block.heading) parts.push(block.heading)
        if (Array.isArray(block.items)) {
          for (const item of block.items) {
            if (item.value) parts.push(item.value)
            if (item.description) parts.push(item.description)
          }
        }
        break
      case 'quickLinks':
        if (block.title) parts.push(block.title)
        if (block.description) parts.push(block.description)
        break
    }
  }

  return parts.join(' ').trim()
}

interface SearchResult {
  id: number | string
  title: string
  excerpt?: string
  email?: string
  phone?: string
  slug: string
  collection: 'pages' | 'contacts' | 'articles' | 'subjects' | 'events'
}

interface SearchResponse {
  pages: SearchResult[]
  contacts: SearchResult[]
  articles: SearchResult[]
  events: SearchResult[]
  subjects: SearchResult[]
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const query = searchParams.get('q')?.trim()
  const locale = (searchParams.get('locale') as 'sk' | 'en') || 'sk'

  const payload = await getPayload({ config: configPromise })
  const isSearch = query && query.length >= 2

  const [pagesResult, contactsResult, articlesResult, eventsResult, subjectsResult] = await Promise.all([
    payload.find({
      collection: 'pages',
      locale,
      limit: isSearch ? 50 : 10,
      pagination: false,
      sort: '-updatedAt',
      where: { _status: { equals: 'published' } },
    }),
    payload.find({
      collection: 'contacts',
      locale,
      limit: 10,
      pagination: false,
      sort: '-updatedAt',
      ...(isSearch
        ? {
            where: {
              or: [
                { firstName: { like: query } },
                { lastName: { like: query } },
                { email: { like: query } },
                { phone: { like: query } },
              ],
            },
          }
        : {}),
    }),
    payload.find({
      collection: 'articles',
      locale,
      limit: isSearch ? 50 : 10,
      pagination: false,
      sort: '-updatedAt',
      where: { _status: { equals: 'published' } },
    }),
    payload.find({
      collection: 'events',
      locale,
      limit: isSearch ? 50 : 10,
      pagination: false,
      sort: '-startDate',
      where: { _status: { equals: 'published' } },
    }),
    payload.find({
      collection: 'subjects',
      locale,
      limit: 10,
      pagination: false,
      sort: '-updatedAt',
      ...(isSearch
        ? {
            where: {
              or: [
                { name: { like: query } },
                { code: { like: query } },
                { abbreviation: { like: query } },
              ],
            },
          }
        : {}),
    }),
  ])

  // --- Default mode: return 10 newest per collection ---
  if (!isSearch) {
    const pages: SearchResult[] = pagesResult.docs.map((page) => {
      const contentText = page.layout ? extractPageText(page.layout, 300) : ''
      return {
        id: page.id,
        title: page.title,
        excerpt: contentText.substring(0, 200) || '',
        slug: page.slug || '',
        collection: 'pages' as const,
      }
    })

    const contacts: SearchResult[] = contactsResult.docs.slice(0, 10).map((contact) => ({
      id: contact.id,
      title: contact.fullName || `${contact.firstName} ${contact.lastName}`,
      email: contact.email || undefined,
      phone: contact.phone || undefined,
      slug: contact.slug || '',
      collection: 'contacts' as const,
    }))

    const articles: SearchResult[] = articlesResult.docs.map((article) => ({
      id: article.id,
      title: article.title,
      excerpt: article.layout
        ? extractPageText(article.layout as LayoutBlock[], 200).substring(0, 200)
        : '',
      slug: article.slug || '',
      collection: 'articles' as const,
    }))

    const events: SearchResult[] = eventsResult.docs.slice(0, 10).map((event) => ({
      id: event.id,
      title: event.title,
      excerpt: formatEventDateRange(event.startDate, event.endDate, locale),
      slug: event.slug || '',
      collection: 'events' as const,
    }))

    const subjects: SearchResult[] = subjectsResult.docs.slice(0, 10).map((subject) => ({
      id: subject.id,
      title: `${subject.code} - ${subject.name}`,
      excerpt: subject.abbreviation || undefined,
      slug: subject.slug || '',
      collection: 'subjects' as const,
    }))

    return NextResponse.json({ pages, contacts, articles, events, subjects })
  }

  // --- Search mode ---
  const lowerQuery = query.toLowerCase()

  // Process pages — extract text from layout blocks and check for match
  const pages: SearchResult[] = []
  for (const page of pagesResult.docs) {
    if (pages.length >= 10) break
    const contentText = page.layout ? extractPageText(page.layout, 1000) : ''
    const titleMatch = page.title.toLowerCase().includes(lowerQuery)
    const contentMatch = contentText.toLowerCase().includes(lowerQuery)
    if (!titleMatch && !contentMatch) continue
    pages.push({
      id: page.id,
      title: page.title,
      excerpt: buildExcerpt(contentText, query, 200),
      slug: page.slug || '',
      collection: 'pages',
    })
  }

  // Process contacts
  const contacts: SearchResult[] = contactsResult.docs.map((contact) => ({
    id: contact.id,
    title: contact.fullName || `${contact.firstName} ${contact.lastName}`,
    email: contact.email || undefined,
    phone: contact.phone || undefined,
    slug: contact.slug || '',
    collection: 'contacts' as const,
  }))

  // Process articles — extract text from layout blocks
  const articles: SearchResult[] = []
  for (const article of articlesResult.docs) {
    if (articles.length >= 10) break
    const contentText = article.layout
      ? extractPageText(article.layout as LayoutBlock[], 1000)
      : ''
    const titleMatch = article.title.toLowerCase().includes(lowerQuery)
    const contentMatch = contentText.toLowerCase().includes(lowerQuery)
    if (!titleMatch && !contentMatch) continue
    articles.push({
      id: article.id,
      title: article.title,
      excerpt: buildExcerpt(contentText, query, 200),
      slug: article.slug || '',
      collection: 'articles',
    })
  }

  // Process events — match by title only (date strings aren't user-text-searchable)
  const events: SearchResult[] = []
  for (const event of eventsResult.docs) {
    if (events.length >= 10) break
    const titleMatch = event.title.toLowerCase().includes(lowerQuery)
    if (!titleMatch) continue
    events.push({
      id: event.id,
      title: event.title,
      excerpt: formatEventDateRange(event.startDate, event.endDate, locale),
      slug: event.slug || '',
      collection: 'events',
    })
  }

  // Process subjects
  const subjects: SearchResult[] = subjectsResult.docs.slice(0, 10).map((subject) => ({
    id: subject.id,
    title: `${subject.code} - ${subject.name}`,
    excerpt: subject.abbreviation || undefined,
    slug: subject.slug || '',
    collection: 'subjects' as const,
  }))

  const response: SearchResponse = { pages, contacts, articles, events, subjects }
  return NextResponse.json(response)
}

function formatEventDateRange(
  start: string | null | undefined,
  end: string | null | undefined,
  locale: 'sk' | 'en',
): string {
  if (!start) return ''
  const fmt = (d: string) => new Date(d).toLocaleDateString(locale === 'en' ? 'en-GB' : 'sk-SK')
  const s = fmt(start)
  if (!end) return s
  const e = fmt(end)
  return s === e ? s : `${s} – ${e}`
}

function buildExcerpt(text: string, query: string, maxLen: number): string {
  if (!text) return ''

  const lowerText = text.toLowerCase()
  const lowerQuery = query.toLowerCase()
  const matchIndex = lowerText.indexOf(lowerQuery)

  if (matchIndex === -1) {
    return text.substring(0, maxLen) + (text.length > maxLen ? '...' : '')
  }

  const contextBefore = Math.floor((maxLen - query.length) / 2)
  let start = Math.max(0, matchIndex - contextBefore)
  const end = Math.min(text.length, start + maxLen)

  if (end === text.length && end - start < maxLen) {
    start = Math.max(0, end - maxLen)
  }

  let excerpt = text.substring(start, end)
  if (start > 0) excerpt = '...' + excerpt
  if (end < text.length) excerpt = excerpt + '...'

  return excerpt
}
