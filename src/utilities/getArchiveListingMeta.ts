import type { Metadata } from 'next'
import type { Media, WebsiteSetting } from '@/payload-types'
import { getWebsiteSettings, getDepartmentName } from './getWebsiteSettings'
import { getServerSideURL } from './getURL'
import { mergeOpenGraph } from './mergeOpenGraph'

export type ArchiveKey = 'articles' | 'contacts' | 'subjects' | 'events'

const archiveFieldMap = {
  articles: 'archiveArticles',
  contacts: 'archiveContacts',
  subjects: 'archiveSubjects',
  events: 'archiveEvents',
} as const satisfies Record<ArchiveKey, keyof WebsiteSetting>

function resolveImageUrl(
  image: Media | number | null | undefined,
  serverUrl: string,
): string | undefined {
  if (!image || typeof image !== 'object' || !('url' in image)) return undefined
  const sized = image.sizes?.og?.url || image.url
  return sized ? serverUrl + sized : undefined
}

export async function getArchiveListingMeta({
  archiveKey,
  locale,
  pathname,
  fallbackTitle,
  languages,
}: {
  archiveKey: ArchiveKey
  locale: string
  pathname: string
  fallbackTitle: string
  languages?: Record<string, string>
}): Promise<Metadata> {
  const settings = await getWebsiteSettings(locale)
  const deptName = getDepartmentName(settings)
  const serverUrl = getServerSideURL()

  const archiveSeo = settings[archiveFieldMap[archiveKey]]

  const title = archiveSeo?.metaTitle || `${fallbackTitle} | ${deptName}`
  const description = archiveSeo?.metaDescription || settings.metaDescription || undefined

  const archiveImageUrl = resolveImageUrl(archiveSeo?.ogImage, serverUrl)
  const defaultImageUrl = resolveImageUrl(settings.defaultOgImage, serverUrl)
  const ogImageUrl = archiveImageUrl || defaultImageUrl

  const canonicalUrl = `${serverUrl}${pathname}`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
    },
    openGraph: mergeOpenGraph({
      title,
      description: description || '',
      images: ogImageUrl ? [{ url: ogImageUrl }] : undefined,
      url: canonicalUrl,
      type: 'website',
    }),
  }
}
