import type { CollectionSlug, FieldHook } from 'payload'
import { sql } from 'drizzle-orm'

const localizedCache = new Map<string, boolean>()

/**
 * Field-level beforeChange hook for slug fields.
 * Runs AFTER Payload's built-in slug generation hook, so `value`
 * is guaranteed to contain the generated slug.
 *
 * If a duplicate is found, appends -1, -2, etc. until unique.
 */
export const ensureUniqueSlug = (
  collectionSlug: CollectionSlug,
  slugFieldName: string = 'slug',
): FieldHook => {
  return async ({ value, originalDoc, req }) => {
    let slug = value as string | undefined
    if (!slug) return value

    slug = slug.replace(/^-+|-+$/g, '')
    if (!slug) return value

    const currentId = originalDoc?.id
    const locale = req.locale || 'sk'
    const db = req.payload.db?.drizzle
    if (!db) return slug

    const table = collectionSlug.replace(/-/g, '_')
    const localesTable = `${table}_locales`
    const cacheKey = `${table}:${slugFieldName}`

    if (!localizedCache.has(cacheKey)) {
      try {
        const r = await db.execute(sql.raw(
          `SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='${localesTable}' AND column_name='${slugFieldName}' LIMIT 1`
        ))
        localizedCache.set(cacheKey, (r.rows?.length ?? 0) > 0)
      } catch {
        localizedCache.set(cacheKey, false)
      }
    }
    const isLocalized = localizedCache.get(cacheKey)!

    let candidate = slug
    let suffix = 0

    while (true) {
      const escaped = candidate.replace(/'/g, "''")
      let count: number

      if (isLocalized) {
        const idFilter = currentId ? ` AND l._parent_id != ${Number(currentId)}` : ''
        const r = await db.execute(sql.raw(
          `SELECT COUNT(*)::int AS c FROM "${localesTable}" l WHERE l."${slugFieldName}" = '${escaped}' AND l._locale = '${locale}'${idFilter}`
        ))
        count = (r.rows?.[0] as { c: number })?.c ?? 0
      } else {
        const idFilter = currentId ? ` AND id != ${Number(currentId)}` : ''
        const r = await db.execute(sql.raw(
          `SELECT COUNT(*)::int AS c FROM "${table}" WHERE "${slugFieldName}" = '${escaped}'${idFilter}`
        ))
        count = (r.rows?.[0] as { c: number })?.c ?? 0
      }

      if (count === 0) return candidate

      suffix++
      candidate = `${slug}-${suffix}`
    }
  }
}
