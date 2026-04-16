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

// Cache for collection config lookups
function getCollectionLabel(
  config: { collections: { slug: string; labels?: { singular?: unknown } }[] },
  slug: string,
): string {
  const col = config.collections.find((c) => c.slug === slug)
  if (!col?.labels?.singular) return slug
  return typeof col.labels.singular === 'string' ? col.labels.singular : slug
}

// Derive parent collection slug from a table name
function tableToSlug(tableName: string): string {
  return tableName
    .replace(/_rels$/, '')
    .replace(/_blocks_.*/, '')
    .replace(/_locales$/, '')
    .replace(/_/g, '-')
}

/**
 * Generic reference checker.
 * Searches 3 storage layers in PostgreSQL:
 * 1. _rels tables (polymorphic relationships, block relationships)
 * 2. Direct FK columns (uploads, hasOne relationships)
 * 3. Lexical rich text JSONB (internal links in rich text content)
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

  const config = payload.config
  const refs: Ref[] = []
  const seenDocs = new Set<string>()
  const debugErrors: string[] = []
  const numericIds = ids.map(Number).filter(Boolean)
  const idsStr = numericIds.join(',')

  if (!idsStr) return NextResponse.json({ refs: [] })

  // Column name that references our collection: {slug_with_underscores}_id
  const refColumn = `${collection.replace(/-/g, '_')}_id`

  // Skip auto-generated / internal collections
  const skipSlugs = new Set([
    'search',
    'search-results',
    'search_results',
    'payload-locked-documents',
    'payload_locked_documents',
    'payload-preferences',
    'payload_preferences',
    'payload-migrations',
    'payload_migrations',
    'redirects',
    'forms',
    'form-submissions',
    'form_submissions',
  ])
  const shouldSkip = (slug: string) => skipSlugs.has(slug) || skipSlugs.has(slug.replace(/-/g, '_'))

  // Helper: resolve a parent doc title
  async function resolveTitle(slug: string, parentId: number): Promise<string> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const doc = await payload.findByID({
        collection: slug as any,
        id: parentId,
        depth: 0,
        select: { title: true, name: true, slug: true, filename: true },
      })
      const d = doc as unknown as Record<string, unknown>
      return (d.title || d.name || d.filename || d.slug || `#${parentId}`) as string
    } catch {
      return `#${parentId}`
    }
  }

  // Helper: add a ref if not seen (dedup by slug + parentId + field)
  async function addRef(slug: string, parentId: number, field: string) {
    const key = `${slug}:${parentId}:${field}`
    if (seenDocs.has(key)) return
    seenDocs.add(key)

    // Resolve title only once per document
    const titleKey = `${slug}:${parentId}`
    if (!titleCache.has(titleKey)) {
      titleCache.set(titleKey, await resolveTitle(slug, parentId))
    }

    refs.push({
      sourceCollection: getCollectionLabel(config, slug),
      sourceSlug: slug,
      sourceField: field,
      docId: parentId,
      docTitle: titleCache.get(titleKey)!,
    })
  }
  const titleCache = new Map<string, string>()

  // ── 1. Search _rels tables ──
  // These store: polymorphic relationships, block relationships, hasMany relationships
  // Two types: collection-level (pages_rels) and block-level (pages_blocks_cta_rels)
  // Block-level _rels have parent_id → block table row, not the page. Need to join through.
  try {
    const relsTablesResult = await db.execute(sql`
      SELECT table_name FROM information_schema.columns
      WHERE column_name = ${refColumn} AND table_schema = 'public'
      AND table_name LIKE '%_rels'
    `)

    for (const { table_name } of (relsTablesResult.rows || []) as { table_name: string }[]) {
      if (table_name.startsWith('_')) continue // skip version tables
      const slug = tableToSlug(table_name)
      if (shouldSkip(slug)) continue

      const collectionTable = collection.replace(/-/g, '_')

      // Detect block-level _rels: pattern like pages_blocks_cta_rels
      const blockMatch = table_name.match(/^(.+?)_blocks_(.+?)_rels$/)

      if (blockMatch) {
        // Block-level rels: join through the block table to get the actual document ID
        const blockTable = table_name.replace(/_rels$/, '') // e.g. pages_blocks_button_link
        const isSelfCollection = blockMatch[1] === collectionTable
        const selfExclude = isSelfCollection ? ` AND b."_parent_id" NOT IN (${idsStr})` : ''

        try {
          const rows = await db.execute(
            sql.raw(
              `SELECT DISTINCT b."_parent_id" as doc_id, r."path" FROM "${table_name}" r JOIN "${blockTable}" b ON b."id" = r."parent_id" WHERE r."${refColumn}" IN (${idsStr})${selfExclude} LIMIT 50`,
            ),
          )
          for (const row of (rows.rows || []) as { doc_id: number; path: string }[]) {
            // Mark as block-verified (SQL join confirms it's live, skip path verification)
            await addRef(slug, row.doc_id, `block:${blockMatch[2]}.${row.path || 'reference'}`)
          }
        } catch {
          /* skip */
        }
      } else {
        // Collection-level rels: parent_id IS the document ID
        const isSelfRels = table_name === `${collectionTable}_rels`
        const selfExclude = isSelfRels ? ` AND "parent_id" NOT IN (${idsStr})` : ''

        try {
          const rows = await db.execute(
            sql.raw(
              `SELECT DISTINCT "parent_id", "path" FROM "${table_name}" WHERE "${refColumn}" IN (${idsStr})${selfExclude} LIMIT 50`,
            ),
          )
          for (const row of (rows.rows || []) as { parent_id: number; path: string }[]) {
            await addRef(slug, row.parent_id, row.path || table_name)
          }
        } catch {
          /* skip */
        }
      }
    }
  } catch {
    /* skip */
  }

  // ── 2. Search direct FK columns ──
  // These store: upload fields, hasOne relationships (e.g., hero_image_id, category_id)
  try {
    const fkTablesResult = await db.execute(sql`
      SELECT table_name FROM information_schema.columns
      WHERE column_name = ${refColumn} AND table_schema = 'public'
      AND table_name NOT LIKE '%_rels'
    `)

    for (const { table_name } of (fkTablesResult.rows || []) as { table_name: string }[]) {
      const collectionTable = collection.replace(/-/g, '_')
      if (table_name === collectionTable) continue // skip self
      if (table_name.startsWith('_')) continue // skip version tables
      const fkSlug = tableToSlug(table_name)
      if (shouldSkip(fkSlug)) continue

      try {
        // Tables might be the collection itself or a block/array sub-table
        // Sub-tables have _parent_id pointing to the parent, main tables have id
        const hasParentId = await db.execute(
          sql.raw(
            `SELECT 1 FROM information_schema.columns WHERE table_name = '${table_name}' AND column_name = '_parent_id' AND table_schema = 'public' LIMIT 1`,
          ),
        )

        if (hasParentId.rows?.length) {
          // Sub-table (block or array) — trace back to root collection
          const rows = await db.execute(
            sql.raw(
              `SELECT DISTINCT "_parent_id" FROM "${table_name}" WHERE "${refColumn}" IN (${idsStr}) LIMIT 50`,
            ),
          )
          const sourceSlug = tableToSlug(table_name)
          for (const row of (rows.rows || []) as { _parent_id: number }[]) {
            await addRef(sourceSlug, row._parent_id, refColumn)
          }
        } else {
          // Main collection table — id is the document ID
          const rows = await db.execute(
            sql.raw(
              `SELECT "id" FROM "${table_name}" WHERE "${refColumn}" IN (${idsStr}) LIMIT 50`,
            ),
          )
          const sourceSlug = table_name.replace(/_/g, '-')
          for (const row of (rows.rows || []) as { id: number }[]) {
            await addRef(sourceSlug, row.id, refColumn)
          }
        }
      } catch {
        /* skip */
      }
    }
  } catch {
    /* skip */
  }

  // ── 3. Search Lexical rich text JSONB ──
  // Lexical link nodes have shape: { type: "link", fields: { linkType: "internal",
  //   doc: { relationTo, value } } } — value can be number or string depending on adapter.
  // Use jsonb_path_exists with JSONPath wildcard to match anywhere in the document tree,
  // which avoids LIKE pitfalls (key order, whitespace, escaping).
  try {
    const jsonbResult = await db.execute(sql`
      SELECT table_name, column_name FROM information_schema.columns
      WHERE data_type = 'jsonb' AND table_schema = 'public'
    `)

    const allRows = (jsonbResult.rows || []) as { table_name: string; column_name: string }[]
    // Filter version tables (start with _) in JS — avoids SQL LIKE escape pitfalls
    const jsonbRows = allRows.filter((r) => !r.table_name.startsWith('_'))
    debugErrors.push(
      `Layer 3: ${allRows.length} total JSONB cols, ${jsonbRows.length} after filter`,
    )

    for (const { table_name, column_name } of jsonbRows) {
      const rtSlug = tableToSlug(table_name)
      if (shouldSkip(rtSlug)) continue

      // Build dynamic JOIN chain from sub-table back to root collection table.
      // Sub-table _parent_id always points one level up. Walk until we hit the root.
      const chain: string[] = []
      let walk = table_name.replace(/_locales$/, '')
      const rootTable = walk.split('_blocks_')[0]

      // Sub-table: needs join chain. Push first parent (de-localized) if different.
      if (walk !== table_name) chain.push(walk)

      let safety = 0
      while (walk !== rootTable && safety++ < 8) {
        const lastUnderscore = walk.lastIndexOf('_')
        if (lastUnderscore <= 0) break
        const candidate = walk.substring(0, lastUnderscore)
        if (candidate === rootTable) break
        try {
          const exists = await db.execute(
            sql.raw(
              `SELECT 1 FROM information_schema.columns WHERE table_name = '${candidate}' AND column_name = '_parent_id' AND table_schema = 'public' LIMIT 1`,
            ),
          )
          if (exists.rows?.length) chain.push(candidate)
        } catch {
          /* skip */
        }
        walk = candidate
      }

      // For root tables (no chain), the table's own id IS the doc ID
      const lastAlias = chain.length > 0 ? `t${chain.length}` : 't0'
      const docIdExpr = chain.length > 0 ? `${lastAlias}."_parent_id"` : `t0."id"`

      let joinSql = `SELECT DISTINCT ${docIdExpr} AS doc_id FROM "${table_name}" t0`
      for (let j = 0; j < chain.length; j++) {
        const prevAlias = `t${j}`
        const alias = `t${j + 1}`
        joinSql += ` JOIN "${chain[j]}" ${alias} ON ${alias}."id" = ${prevAlias}."_parent_id"`
      }

      // JSONPath: any node anywhere where relationTo matches AND value matches (num or str)
      const idVariants = numericIds
        .map((id) => `@.value == ${id} || @.value == "${id}"`)
        .join(' || ')
      const jsonPath = `$.** ? (@.relationTo == "${collection}" && (${idVariants}))`

      joinSql += ` WHERE jsonb_path_exists(t0."${column_name}", '${jsonPath}') LIMIT 30`

      try {
        const rows = await db.execute(sql.raw(joinSql))
        if (!rows.rows?.length) continue

        const sourceSlug = rootTable.replace(/_/g, '-')
        debugErrors.push(`Layer 3 HIT: ${table_name}.${column_name} → ${rows.rows.length} rows`)
        for (const row of (rows.rows || []) as { doc_id: number }[]) {
          await addRef(sourceSlug, row.doc_id, `rich text (${column_name})`)
        }
      } catch (e) {
        debugErrors.push(
          `Layer 3 query error for ${table_name}.${column_name}: ${(e as Error).message}`,
        )
      }
    }
  } catch (e) {
    debugErrors.push(`Layer 3 schema query error: ${(e as Error).message}`)
  }

  // ── 4. Verify references are not stale ──
  // Payload's Drizzle adapter can leave orphaned _rels rows after block edits.
  // Walk the actual document path to confirm the reference still exists.
  const verified: Ref[] = []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const docObjCache = new Map<string, any>()

  for (const ref of refs) {
    if (ref.isGlobal) {
      verified.push(ref)
      continue
    }

    // Refs from direct FK columns, block-level joins, or JSONB search are always valid
    if (
      !ref.sourceField.includes('.') ||
      ref.sourceField.startsWith('block:') ||
      ref.sourceField.includes('rich text')
    ) {
      verified.push(ref)
      continue
    }

    // For _rels path entries, traverse the document to verify the path exists
    const cacheKey = `${ref.sourceSlug}:${ref.docId}`
    let doc = docObjCache.get(cacheKey)

    if (doc === undefined) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        doc = await payload.findByID({
          collection: ref.sourceSlug as any,
          id: ref.docId as number,
          depth: 0,
        })
        docObjCache.set(cacheKey, doc)
      } catch {
        verified.push(ref)
        continue
      }
    }

    // Walk the path: "layout.14.items.2.link.reference" → doc.layout[14].items[2].link.reference
    const pathParts = ref.sourceField.split('.')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = doc
    let valid = true
    for (const part of pathParts) {
      if (current == null) {
        valid = false
        break
      }
      if (Array.isArray(current)) {
        const idx = parseInt(part, 10)
        if (isNaN(idx) || idx >= current.length) {
          valid = false
          break
        }
        current = current[idx]
      } else if (typeof current === 'object') {
        current = current[part]
      } else {
        valid = false
        break
      }
    }

    // Check if the resolved value matches one of our target IDs
    if (valid && current != null) {
      const val = typeof current === 'object' ? current.value : current
      if (numericIds.includes(Number(val))) {
        verified.push(ref)
        continue
      }
    }

    // Path didn't resolve — stale entry, skip it
  }

  return NextResponse.json({ refs: verified, ...(debugErrors.length > 0 && { debug: debugErrors }) })
}
