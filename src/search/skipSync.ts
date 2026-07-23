import type { SearchPluginConfig } from '@payloadcms/plugin-search/types'

type StrictLocaleCollection = 'pages' | 'articles'

export const skipSearchSyncWithoutLocale: NonNullable<SearchPluginConfig['skipSync']> = async ({
  collectionSlug,
  doc,
  locale,
  req,
}) => {
  if (locale !== 'en' || !isStrictLocaleCollection(collectionSlug)) return false

  const localizedDoc = await req.payload.findByID({
    collection: collectionSlug,
    id: doc.id,
    locale: 'en',
    fallbackLocale: false,
    depth: 0,
    disableErrors: true,
    req,
    select: {
      title: true,
      slug: true,
    },
  })

  return !hasValue(localizedDoc?.title) || !hasValue(localizedDoc?.slug)
}

function isStrictLocaleCollection(value: string): value is StrictLocaleCollection {
  return value === 'pages' || value === 'articles'
}

function hasValue(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}
