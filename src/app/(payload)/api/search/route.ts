import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'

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
  //
  // We NEVER fetch `layout` — pages/articles have 40+ block tables each and
  // joining them blew search to 7s+ on Plesk. Search against title and
  // meta.description only (what editors curate for SEO/discoverability).
  //
  // In search mode we pull ALL rows (limit: 0). Since rows are tiny — just
  // title/slug/meta — there's no layout-table-join cost, so scanning every
  // doc in JS is fine at the current catalog size.

  const pagesResult = await payload.find({
    collection: 'pages',
    locale,
    depth: 0,
    limit: isSearch ? 0 : 10,
    pagination: false,
    sort: '-updatedAt',
    where: { _status: { equals: 'published' } },
    select: { title: true, slug: true, meta: true },
  })

  const contactsResult = await payload.find({
    collection: 'contacts',
    locale,
    depth: 0,
    limit: isSearch ? 0 : 10,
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
    limit: isSearch ? 0 : 10,
    pagination: false,
    sort: '-updatedAt',
    where: { _status: { equals: 'published' } },
    select: { title: true, slug: true, meta: true },
  })

  const eventsResult = await payload.find({
    collection: 'events',
    locale,
    depth: 0,
    limit: isSearch ? 0 : 10,
    pagination: false,
    sort: '-startDate',
    where: { _status: { equals: 'published' } },
    select: {
      title: true,
      slug: true,
      startDate: true,
      endDate: true,
      meta: true,
    },
  })

  const subjectsResult = await payload.find({
    collection: 'subjects',
    locale,
    depth: 0,
    limit: isSearch ? 0 : 10,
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
    // Default-mode pages/articles are fetched with `select` (no layout), so
    // the excerpt comes from meta.description — which is what the author
    // curated for SEO anyway, and is typically higher quality than raw
    // block text.
    const pages: SearchResult[] = pagesResult.docs.map((page) => ({
      id: page.id,
      title: page.title,
      excerpt: page.meta?.description || '',
      slug: page.slug || '',
      collection: 'pages' as const,
    }))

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
      excerpt: article.meta?.description || '',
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
    const description = page.meta?.description || ''
    const titleMatch = normalize(page.title).includes(q)
    const descMatch = normalize(description).includes(q)
    if (!titleMatch && !descMatch) continue
    pages.push({
      id: page.id,
      title: page.title,
      excerpt: buildExcerpt(description, query!, 200),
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
    const description = article.meta?.description || ''
    const titleMatch = normalize(article.title).includes(q)
    const descMatch = normalize(description).includes(q)
    if (!titleMatch && !descMatch) continue
    articles.push({
      id: article.id,
      title: article.title,
      excerpt: buildExcerpt(description, query!, 200),
      slug: article.slug || '',
      collection: 'articles',
    })
  }

  const events: SearchResult[] = []
  for (const event of eventsResult.docs) {
    if (events.length >= 10) break
    const description = event.meta?.description || ''
    if (!normalize(event.title).includes(q) && !normalize(description).includes(q)) continue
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
