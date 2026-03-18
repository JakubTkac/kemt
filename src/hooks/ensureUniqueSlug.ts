import type { CollectionSlug, FieldHook, RowField } from 'payload'

/**
 * A reusable field-level beforeChange hook that ensures slug uniqueness
 * within a collection (per locale for localized fields).
 *
 * If a duplicate slug is found, appends -1, -2, etc. until unique.
 */
export const ensureUniqueSlug = (collectionSlug: CollectionSlug): FieldHook => {
  return async ({ data, originalDoc, req, value }) => {
    if (!value) return value

    const currentId = originalDoc?.id || data?.id
    const locale = req.locale || undefined

    let candidate = value
    let suffix = 0

    while (true) {
      const existing = await req.payload.find({
        collection: collectionSlug,
        where: {
          slug: { equals: candidate },
          ...(currentId ? { id: { not_equals: currentId } } : {}),
        },
        limit: 1,
        pagination: false,
        depth: 0,
        locale,
      })

      if (existing.docs.length === 0) {
        return candidate
      }

      suffix++
      candidate = `${value}-${suffix}`
    }
  }
}

/**
 * Helper to inject ensureUniqueSlug into Payload's slugField() via the overrides option.
 * The slugField() creates a RowField with [checkbox, textField] — this adds the hook to the text field.
 */
export const withUniqueSlug = (collectionSlug: CollectionSlug) => {
  return (field: RowField): RowField => {
    const slugTextField = field.fields[1]
    if ('hooks' in slugTextField && slugTextField.type === 'text') {
      slugTextField.hooks = {
        ...slugTextField.hooks,
        beforeChange: [
          ...(slugTextField.hooks?.beforeChange || []),
          ensureUniqueSlug(collectionSlug),
        ],
      }
    }
    return field
  }
}
