import { getPayload, type Payload, type Where } from 'payload'
import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import type { Search as PayloadSearch } from '@/payload-types'

interface SearchResult {
  id: number | string
  title: string
  excerpt?: string
  email?: string
  phone?: string
  slug: string
  collection: SearchCollection
}

interface SearchResponse {
  pages: SearchResult[]
  contacts: SearchResult[]
  articles: SearchResult[]
  events: SearchResult[]
  subjects: SearchResult[]
}

type Locale = 'sk' | 'en'
type SearchCollection = 'pages' | 'contacts' | 'articles' | 'subjects' | 'events'
type StrictLocaleCollection = 'pages' | 'articles'
type SearchDoc = PayloadSearch & {
  abbreviation?: string | null
  email?: string | null
  phone?: string | null
  startDate?: string | null
  endDate?: string | null
}

const SEARCH_LIMIT = 10
const SEARCH_STRICT_LOCALE_SCAN_LIMIT = 50
const SEARCH_COLLECTIONS: SearchCollection[] = [
  'pages',
  'contacts',
  'articles',
  'events',
  'subjects',
]

const sortByCollection: Record<SearchCollection, string> = {
  pages: '-updatedAt',
  contacts: '-updatedAt',
  articles: '-updatedAt',
  events: '-startDate',
  subjects: '-updatedAt',
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const query = searchParams.get('q')?.trim()
  const locale = toLocale(searchParams.get('locale'))
  const isSearch = !!query && query.length >= 2

  const payload = await getPayload({ config: configPromise })
  const entries = await Promise.all(
    SEARCH_COLLECTIONS.map(async (collection) => {
      const disableFallback = requiresExplicitLocale(locale, collection)
      const result = await payload.find({
        collection: 'search',
        locale,
        fallbackLocale: disableFallback ? false : undefined,
        depth: 0,
        limit: disableFallback ? SEARCH_STRICT_LOCALE_SCAN_LIMIT : SEARCH_LIMIT,
        pagination: false,
        sort: sortByCollection[collection],
        where: buildSearchWhere(collection, locale, isSearch ? query : null),
      })

      const docsForLocale = await filterSearchDocsByExplicitLocale(
        payload,
        collection,
        locale,
        result.docs as SearchDoc[],
      )

      const docs = docsForLocale
        .slice(0, SEARCH_LIMIT)
        .map((doc) => mapSearchDoc(doc, collection, locale, isSearch ? query : null))
        .filter((doc): doc is SearchResult => Boolean(doc))

      return [collection, docs] as const
    }),
  )

  const response: SearchResponse = {
    pages: [],
    contacts: [],
    articles: [],
    events: [],
    subjects: [],
  }

  for (const [collection, docs] of entries) {
    response[collection] = docs
  }

  return NextResponse.json(response)
}

function buildSearchWhere(
  collection: SearchCollection,
  locale: Locale,
  query: string | null | undefined,
): Where {
  const collectionWhere: Where = {
    'doc.relationTo': {
      equals: collection,
    },
  }

  const conditions: Where[] = [collectionWhere]

  if (requiresExplicitLocale(locale, collection)) {
    conditions.push({
      title: {
        exists: true,
      },
    })
  }

  if (query) {
    conditions.push({
      or: [
        { title: { like: query } },
        { 'meta.description': { like: query } },
        { email: { like: query } },
        { phone: { like: query } },
        { abbreviation: { like: query } },
      ],
    })
  }

  return conditions.length === 1 ? collectionWhere : { and: conditions }
}

function mapSearchDoc(
  doc: SearchDoc,
  fallbackCollection: SearchCollection,
  locale: Locale,
  query: string | null | undefined,
): SearchResult | null {
  const collection = toSearchCollection(doc.doc?.relationTo) || fallbackCollection
  const title = doc.title || doc.meta?.title || ''
  if (!title) return null

  const description = doc.meta?.description || ''
  const result: SearchResult = {
    id: getSearchDocValueID(doc) || doc.id,
    title,
    slug: doc.slug || '',
    collection,
  }

  if (collection === 'contacts') {
    result.email = doc.email || undefined
    result.phone = doc.phone || undefined
    return result
  }

  if (collection === 'events') {
    result.excerpt = formatEventDateRange(doc.startDate, doc.endDate, locale)
    return result
  }

  if (collection === 'subjects') {
    result.excerpt = doc.abbreviation || undefined
    return result
  }

  result.excerpt = query ? buildExcerpt(description, query, 200) : description
  return result
}

function toLocale(value: string | null): Locale {
  return value === 'en' ? 'en' : 'sk'
}

function toSearchCollection(value: string | undefined): SearchCollection | null {
  if (
    value === 'pages' ||
    value === 'contacts' ||
    value === 'articles' ||
    value === 'subjects' ||
    value === 'events'
  ) {
    return value
  }

  return null
}

function requiresExplicitLocale(locale: Locale, collection: SearchCollection): boolean {
  return locale === 'en' && isStrictLocaleCollection(collection)
}

async function filterSearchDocsByExplicitLocale(
  payload: Payload,
  collection: SearchCollection,
  locale: Locale,
  docs: SearchDoc[],
): Promise<SearchDoc[]> {
  if (locale !== 'en' || !isStrictLocaleCollection(collection)) return docs

  const verifiedDocs = await Promise.all(
    docs.map(async (doc) => {
      const id = getSearchDocValueID(doc)
      if (!id) return null

      const localizedDoc = await payload.findByID({
        collection,
        id,
        locale,
        fallbackLocale: false,
        depth: 0,
        disableErrors: true,
        select: {
          title: true,
          slug: true,
        },
      })

      return hasValue(localizedDoc?.title) && hasValue(localizedDoc?.slug) ? doc : null
    }),
  )

  return verifiedDocs.filter((doc): doc is SearchDoc => Boolean(doc))
}

function isStrictLocaleCollection(
  collection: SearchCollection,
): collection is StrictLocaleCollection {
  return collection === 'pages' || collection === 'articles'
}

function getSearchDocValueID(doc: SearchDoc): number | string | null {
  const value = doc.doc?.value
  if (typeof value === 'number' || typeof value === 'string') return value

  if (value && typeof value === 'object' && 'id' in value) {
    const id = (value as { id?: unknown }).id
    return typeof id === 'number' || typeof id === 'string' ? id : null
  }

  return null
}

function hasValue(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function normalize(s: string | null | undefined): string {
  if (!s) return ''
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function formatEventDateRange(
  start: string | null | undefined,
  end: string | null | undefined,
  locale: Locale,
): string {
  if (!start) return ''
  const fmt = (d: string) => new Date(d).toLocaleDateString(locale === 'en' ? 'en-GB' : 'sk-SK')
  const s = fmt(start)
  if (!end) return s
  const e = fmt(end)
  return s === e ? s : `${s} - ${e}`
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
