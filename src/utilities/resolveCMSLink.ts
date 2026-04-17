import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

type LinkReference = {
  relationTo: string
  value: unknown
}

type LinkLike = {
  type?: 'reference' | 'custom' | null
  url?: string | null
  reference?: LinkReference | null
  newTab?: boolean | null
}

// Resolves a CMS link object (from the `link()` field helper) into a concrete
// href. Returns null if the link is incomplete (e.g. reference points at an
// unpublished doc with no slug, or custom URL is empty).
export function resolveCMSLink(link: LinkLike | null | undefined): string | null {
  if (!link) return null

  if (link.type === 'reference' && link.reference) {
    const ref = link.reference
    if (typeof ref.value === 'object' && ref.value !== null) {
      const slug = (ref.value as { slug?: string | null }).slug
      if (slug) return getCollectionUrl(ref.relationTo as LinkableCollection, slug)
    }
    return null
  }

  return link.url || null
}
