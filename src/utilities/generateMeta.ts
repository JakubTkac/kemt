import type { Metadata } from 'next'

import type { Media, Page, Article, Contact, Subject, Config } from '../payload-types'

import { mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'
import { getWebsiteSettings, getDepartmentName } from './getWebsiteSettings'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null, fallbackUrl?: string) => {
  const serverUrl = getServerSideURL()

  let url = fallbackUrl || serverUrl + '/kemt_logo.webp'

  if (image && typeof image === 'object' && 'url' in image) {
    const ogUrl = image.sizes?.og?.url

    url = ogUrl ? serverUrl + ogUrl : serverUrl + image.url
  }

  return url
}

/**
 * Resolve a display title from the document, with smart fallbacks.
 * Priority: meta.title > collection-specific fields > deptName
 */
function resolveTitle(doc: Record<string, unknown> | null | undefined, deptName: string): string {
  if (!doc) return deptName

  // 1. Explicit meta.title (set in admin SEO tab)
  const meta = doc.meta as { title?: string } | undefined
  if (meta?.title) return meta.title

  // 2. Contact: fullName or firstName+lastName
  if (doc.fullName && typeof doc.fullName === 'string') {
    return `${doc.fullName}`
  }
  if (doc.firstName || doc.lastName) {
    const parts = [doc.titlesBeforeName, doc.firstName, doc.lastName]
      .filter((p) => p && typeof p === 'string') as string[]
    const suffix = doc.titlesAfterName && typeof doc.titlesAfterName === 'string' ? `, ${doc.titlesAfterName}` : ''
    if (parts.length > 0) return `${parts.join(' ')}${suffix}`
  }

  // 3. Subject: name + code
  if (doc.code && doc.name) {
    const abbr = doc.abbreviation || ''
    return abbr ? `${doc.name} - ${abbr} (${doc.code})` : `${doc.name} (${doc.code})`
  }

  // 4. Page/Article/Event: title (skip "home" slug used as page title)
  if (doc.title && typeof doc.title === 'string' && doc.title.toLowerCase() !== 'home') {
    return `${doc.title} | ${deptName}`
  }

  return deptName
}

/**
 * Resolve a meta description from the document, with smart fallbacks.
 * Priority: meta.description > collection-specific fields > undefined
 */
function resolveDescription(doc: Record<string, unknown> | null | undefined): string | undefined {
  if (!doc) return undefined

  const meta = doc.meta as { description?: string } | undefined
  if (meta?.description) return meta.description

  // Subject: learningOutcomes
  if (doc.learningOutcomes && typeof doc.learningOutcomes === 'string') {
    const text = doc.learningOutcomes as string
    return text.length > 160 ? text.slice(0, 157) + '...' : text
  }

  // Contact: build from subtitle + category + contact info
  if (doc.firstName || doc.lastName || doc.fullName) {
    const parts: string[] = []
    if (doc.subtitle && typeof doc.subtitle === 'string') parts.push(doc.subtitle)
    if (doc.category && typeof doc.category === 'object' && (doc.category as Record<string, unknown>).title) {
      parts.push(String((doc.category as Record<string, unknown>).title))
    }
    if (doc.office && typeof doc.office === 'string') parts.push(doc.office)
    if (doc.email && typeof doc.email === 'string') parts.push(doc.email)
    if (doc.phone && typeof doc.phone === 'string') parts.push(doc.phone)
    if (parts.length > 0) {
      const text = parts.join(' | ')
      return text.length > 160 ? text.slice(0, 157) + '...' : text
    }
  }

  return undefined
}

export const generateMeta = async (args: {
  doc: Partial<Page> | Partial<Article> | Partial<Contact> | Partial<Subject> | null
  pathname?: string
}): Promise<Metadata> => {
  const { doc, pathname } = args
  const settings = await getWebsiteSettings()
  const deptName = getDepartmentName(settings)
  const serverUrl = getServerSideURL()

  const defaultOgUrl = settings.defaultOgImage && typeof settings.defaultOgImage === 'object'
    ? serverUrl + (settings.defaultOgImage.sizes?.og?.url || settings.defaultOgImage.url)
    : undefined

  // Fallback: use heroImage (articles) or photo (contacts) when no explicit meta image is set
  const d = (doc || {}) as Record<string, unknown>
  const metaImage = doc?.meta?.image || d.heroImage || d.photo || null

  const ogImage = getImageURL(metaImage as Media | Config['db']['defaultIDType'] | null | undefined, defaultOgUrl)

  const title = resolveTitle(doc as Record<string, unknown>, deptName)
  const description = resolveDescription(doc as Record<string, unknown>)

  // Build canonical URL
  const canonicalPath = pathname || (doc?.slug ? `/${doc.slug}` : '/')
  const canonicalUrl = canonicalPath.startsWith('http') ? canonicalPath : `${serverUrl}${canonicalPath}`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: mergeOpenGraph({
      title,
      description: description || '',
      images: ogImage ? [{ url: ogImage }] : undefined,
      url: canonicalUrl,
    }),
  }
}
