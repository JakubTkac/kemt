import {
  getCollectionUrl,
  getArchiveListingUrl,
  type LinkableCollection,
} from '@/utilities/getCollectionUrl'

type LinkReference = {
  relationTo: string
  value: unknown
}

type LinkLike = {
  type?: 'reference' | 'custom' | 'archive' | null
  url?: string | null
  reference?: LinkReference | null
  archivePage?: string | null
  newTab?: boolean | null
}

export function resolveCMSLink(
  link: LinkLike | null | undefined,
  locale: string = 'sk',
): string | null {
  if (!link) return null

  if (link.type === 'reference' && link.reference) {
    const ref = link.reference
    if (typeof ref.value === 'object' && ref.value !== null) {
      const slug = (ref.value as { slug?: string | null }).slug
      if (slug) return getCollectionUrl(ref.relationTo as LinkableCollection, slug)
    }
    return null
  }

  if (link.type === 'archive' && link.archivePage) {
    return getArchiveListingUrl(link.archivePage, locale)
  }

  return link.url || null
}
