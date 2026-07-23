import type { FieldHook } from 'payload'

export const formatSlug = (val: string): string =>
  val
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')

/**
 * A hook to format the slug field.
 * Always uses the fallback (e.g. Slovak) value from the target field.
 *
 * @param fallback - The field to use for generating the slug (e.g. "title")
 * @param fallbackLocale - The locale to always use (e.g. "sk")
 */
export const formatSlugHook =
  (fallback: string): FieldHook =>
  ({ data, operation, value }) => {
    if (typeof value === 'string') {
      return formatSlug(value)
    }

    if (operation === 'create' || !data?.slug) {
      const fallbackData = data?.[fallback] || data?.[fallback]

      if (fallbackData && typeof fallbackData === 'string') {
        return formatSlug(fallbackData)
      }
    }

    return value
  }
