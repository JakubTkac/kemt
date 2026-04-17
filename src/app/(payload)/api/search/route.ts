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

// Strip diacritics + lowercase so `poci` matches `Počítačové`. Mirrors what
// the Drizzle unaccent patch does server-side, but entirely in JS — needed
// because the patched ILIKE path 500s on Plesk (unaccent extension missing)
// and because JS normalization is faster than round-tripping to Postgres for
// small collections (<500 rows).
function normalize(s: string | null | undefined): string {
  if (!s) return ''
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const query = searchParams.get('q')?.trim()
  const locale = (searchParams.get('locale') as 'sk' | 'en') || 'sk'

  const payload = await getPayload({ config: configPromise })
  const isSearch = !!query && query.length >= 2
  const q = normalize(query)

  // Sequential fetches instead of Promise.all — Plesk pool=3 makes parallel
  // 5-query fan-out contend for connections and wait, which is slower than
  // issuing them in order. See feedback_pool_max_3_sequential.md.
  // Use `depth: 0` + `select` where possible so we only pull fields we need
  // and skip the 60+ layout-block table joins on contacts/events/subjects.

  const pagesResult = await payload.find({
    collection: 'pages',
    locale,
    depth: 0,
    limit: isSearch ? 30 : 10,
    pagination: false,
    sort: '-updatedAt',
    where: { _status: { equals: 'published' } },
  })

  const contactsResult = await payload.find({
    collection: 'contacts',
    locale,
    depth: 0,
    limit: isSearch ? 500 : 10,
    pagination: false,
    sort: '-updatedAt',
    select: {
      firstName: true,
      lastName: true,
      fullName: true,
      email: true,
      phone: true,
      slug: true,
    },
  })

  const articlesResult = await payload.find({
    collection: 'articles',
    locale,
    depth: 0,
    limit: isSearch ? 30 : 10,
    pagination: false,
    sort: '-updatedAt',
    where: { _status: { equals: 'published' } },
  })

  const eventsResult = await payload.find({
    collection: 'events',
    locale,
    depth: 0,
    limit: isSearch ? 500 : 10,
    pagination: false,
    sort: '-startDate',
    where: { _status: { equals: 'published' } },
    select: {
      title: true,
      slug: true,
      startDate: true,
      endDate: true,
    },
  })

  const subjectsResult = await payload.find({
    collection: 'subjects',
    locale,
    depth: 0,
    limit: isSearch ? 500 : 10,
    pagination: false,
    sort: '-updatedAt',
    select: {
      name: true,
      code: true,
      abbreviation: true,
      slug: true,
    },
  })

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

  // --- Search mode — JS filter with diacritic normalization ---
  // We deliberately do NOT use `where.like` for contacts/subjects/events
  // because the Drizzle unaccent patch rewrites ILIKE to use the `unaccent()`
  // SQL function, which errors on hosts where the PostgreSQL extension isn't
  // installed (currently Plesk prod). Doing the match in JS keeps search
  // alive regardless of the extension's status.

  const pages: SearchResult[] = []
  for (const page of pagesResult.docs) {
    if (pages.length >= 10) break
    const contentText = page.layout ? extractPageText(page.layout, 1000) : ''
    const titleMatch = normalize(page.title).includes(q)
    const contentMatch = normalize(contentText).includes(q)
    if (!titleMatch && !contentMatch) continue
    pages.push({
      id: page.id,
      title: page.title,
      excerpt: buildExcerpt(contentText, query!, 200),
      slug: page.slug || '',
      collection: 'pages',
    })
  }

  const contacts: SearchResult[] = []
  for (const contact of contactsResult.docs) {
    if (contacts.length >= 10) break
    const fullName = contact.fullName || `${contact.firstName || ''} ${contact.lastName || ''}`
    if (
      !normalize(fullName).includes(q) &&
      !normalize(contact.email).includes(q) &&
      !normalize(contact.phone).includes(q)
    ) {
      continue
    }
    contacts.push({
      id: contact.id,
      title: fullName,
      email: contact.email || undefined,
      phone: contact.phone || undefined,
      slug: contact.slug || '',
      collection: 'contacts',
    })
  }

  const articles: SearchResult[] = []
  for (const article of articlesResult.docs) {
    if (articles.length >= 10) break
    const contentText = article.layout
      ? extractPageText(article.layout as LayoutBlock[], 1000)
      : ''
    const titleMatch = normalize(article.title).includes(q)
    const contentMatch = normalize(contentText).includes(q)
    if (!titleMatch && !contentMatch) continue
    articles.push({
      id: article.id,
      title: article.title,
      excerpt: buildExcerpt(contentText, query!, 200),
      slug: article.slug || '',
      collection: 'articles',
    })
  }

  const events: SearchResult[] = []
  for (const event of eventsResult.docs) {
    if (events.length >= 10) break
    if (!normalize(event.title).includes(q)) continue
    events.push({
      id: event.id,
      title: event.title,
      excerpt: formatEventDateRange(event.startDate, event.endDate, locale),
      slug: event.slug || '',
      collection: 'events',
    })
  }

  const subjects: SearchResult[] = []
  for (const subject of subjectsResult.docs) {
    if (subjects.length >= 10) break
    if (
      !normalize(subject.name).includes(q) &&
      !normalize(subject.code).includes(q) &&
      !normalize(subject.abbreviation).includes(q)
    ) {
      continue
    }
    subjects.push({
      id: subject.id,
      title: `${subject.code} - ${subject.name}`,
      excerpt: subject.abbreviation || undefined,
      slug: subject.slug || '',
      collection: 'subjects',
    })
  }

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

  const lowerText = normalize(text)
  const lowerQuery = normalize(query)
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
