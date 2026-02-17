import { PayloadRequest, CollectionSlug } from 'payload'
import { collectionRoutes } from '@/utilities/getCollectionUrl'

type Props = {
  collection: CollectionSlug
  slug: string
  req: PayloadRequest
  locale?: string
}

export const generatePreviewPath = ({ collection, slug, locale }: Props) => {
  // Allow empty strings, e.g. for the homepage
  if (slug === undefined || slug === null) {
    return null
  }

  // Encode to support slugs with special characters
  const encodedSlug = encodeURIComponent(slug)

  const encodedParams = new URLSearchParams({
    slug: encodedSlug,
    collection,
    path: `${collectionRoutes[collection] ?? ''}/${encodedSlug}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  })

  const localePrefix = locale || 'sk'
  const url = `/${localePrefix}/next/preview?${encodedParams.toString()}`

  return url
}
