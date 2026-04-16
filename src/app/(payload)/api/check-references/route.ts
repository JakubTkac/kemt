import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'

interface Ref {
  sourceCollection: string
  sourceSlug: string
  sourceField: string
  docId: number | string
  docTitle: string
  isGlobal?: boolean
}

/**
 * Generic reference checker.
 * Searches all _rels tables in the database for references to the given collection + IDs.
 * This catches everything: top-level fields, block-internal fields, array fields, etc.
 */
export async function POST(req: NextRequest) {
  const body = await req.json()
  const { collection, ids } = body as { collection: string; ids: (number | string)[] }

  if (!collection || !ids?.length) {
    return NextResponse.json({ refs: [] })
  }

  const payload = await getPayload({ config: configPromise })
  const db = payload.db?.drizzle
  if (!db) return NextResponse.json({ refs: [] })

  const refs: Ref[] = []
  const seenDocs = new Set<string>()

  // The column that references our collection is named {collection_slug}_id
  // with hyphens replaced by underscores
  const refColumn = `${collection.replace(/-/g, '_')}_id`

  // Find all tables that have this column (= all _rels tables referencing this collection)
  const tablesResult = await db.execute(sql`
    SELECT table_name
    FROM information_schema.columns
    WHERE column_name = ${refColumn}
    AND table_schema = 'public'
  `)

  const tables = (tablesResult.rows || []) as { table_name: string }[]

  for (const { table_name } of tables) {
    // Skip the collection's own rels table (self-references)
    const collectionTable = collection.replace(/-/g, '_')
    if (table_name === `${collectionTable}_rels`) continue

    // Query this rels table for our IDs
    const idsPlaceholder = ids.map((id) => `${Number(id)}`).join(',')

    try {
      const rows = await db.execute(
        sql.raw(`
          SELECT DISTINCT "${refColumn}", "parent_id", "path"
          FROM "${table_name}"
          WHERE "${refColumn}" IN (${idsPlaceholder})
          LIMIT 50
        `),
      )

      if (!rows.rows?.length) continue

      // Figure out which collection this rels table belongs to
      // Pattern: {collection_slug}_rels or {collection_slug}_blocks_{block}_rels etc.
      const sourceSlug = table_name.replace(/_rels$/, '').replace(/_blocks_.*/, '').replace(/_/g, '-')

      // Find the collection config for a friendly label
      const sourceCol = payload.config.collections.find((c) => c.slug === sourceSlug)
      const sourceLabel = sourceCol?.labels?.singular
        ? typeof sourceCol.labels.singular === 'string' ? sourceCol.labels.singular : sourceSlug
        : sourceSlug

      // Fetch document titles for the parent documents
      for (const row of rows.rows as { parent_id: number; path: string }[]) {
        const docKey = `${sourceSlug}:${row.parent_id}`
        if (seenDocs.has(docKey)) continue
        seenDocs.add(docKey)

        let docTitle = `#${row.parent_id}`

        if (sourceCol) {
          try {
            const doc = await payload.findByID({
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              collection: sourceSlug as any,
              id: row.parent_id,
              depth: 0,
              select: { title: true, name: true, slug: true, filename: true },
            })
            const d = doc as unknown as Record<string, unknown>
            docTitle = (d.title || d.name || d.filename || d.slug || `#${row.parent_id}`) as string
          } catch {
            // Keep the ID as fallback title
          }
        }

        refs.push({
          sourceCollection: sourceLabel,
          sourceSlug,
          sourceField: row.path || table_name.replace(`${sourceSlug.replace(/-/g, '_')}_`, ''),
          docId: row.parent_id,
          docTitle,
        })
      }
    } catch {
      // Skip tables that fail (e.g., globals rels with different structure)
    }
  }

  return NextResponse.json({ refs })
}
