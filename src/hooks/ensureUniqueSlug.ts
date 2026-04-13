import type { CollectionBeforeChangeHook, CollectionSlug } from 'payload'

/**
 * A collection-level beforeChange hook that ensures slug uniqueness
 * within a collection (per locale for localized fields).
 *
 * Runs after all field-level hooks (including Payload's slug auto-generation),
 * so data.slug is guaranteed to be populated.
 *
 * If a duplicate slug is found, appends -1, -2, etc. until unique.
 */
export const ensureUniqueSlug = (
  collectionSlug: CollectionSlug,
  slugFieldName: string = 'slug',
): CollectionBeforeChangeHook => {
  return async ({ data, originalDoc, req }) => {
    let slug = data?.[slugFieldName]
    if (!slug) return data

    // Clean up trailing/leading dashes from slug generation
    slug = slug.replace(/^-+|-+$/g, '')
    if (!slug) return data
    data = { ...data, [slugFieldName]: slug }

    const currentId = originalDoc?.id || data?.id
    const locale = req.locale || undefined

    let candidate = slug
    let suffix = 0

    while (true) {
      const existing = await req.payload.find({
        collection: collectionSlug,
        where: {
          [slugFieldName]: { equals: candidate },
          ...(currentId ? { id: { not_equals: currentId } } : {}),
        },
        limit: 1,
        pagination: false,
        depth: 0,
        locale,
      })

      if (existing.docs.length === 0) {
        if (candidate !== slug) {
          return { ...data, [slugFieldName]: candidate }
        }
        return data
      }

      suffix++
      candidate = `${slug}-${suffix}`
    }
  }
}
