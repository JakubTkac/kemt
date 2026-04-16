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
  count?: number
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

  // Helper: add a ref if not seen (dedup by slug + parentId + field).
  // `count` is how many times this field references our target IDs (default 1).
  async function addRef(slug: string, parentId: number, field: string, count = 1) {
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
      count,
    })
  }
  const titleCache = new Map<string, string>()

  // FK lookup cache: tableName → table that its _parent_id references (null if no FK).
  // Used to walk arbitrarily-deep block nesting back to the root collection table
  // (e.g., page → section → contactReference inline block).
  const parentTableCache = new Map<string, string | null>()
  const getParentTable = async (tbl: string): Promise<string | null> => {
    if (parentTableCache.has(tbl)) return parentTableCache.get(tbl)!
    try {
      const r = await db.execute(
        sql.raw(
          `SELECT ccu.table_name AS p
           FROM information_schema.table_constraints tc
           JOIN information_schema.key_column_usage kcu ON kcu.constraint_name = tc.constraint_name AND kcu.table_schema = tc.table_schema
           JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name = tc.constraint_name AND ccu.table_schema = tc.table_schema
           WHERE tc.constraint_type = 'FOREIGN KEY'
             AND tc.table_schema = 'public'
             AND tc.table_name = '${tbl}'
             AND kcu.column_name = '_parent_id'
           LIMIT 1`,
        ),
      )
      const p = (r.rows?.[0] as { p?: string })?.p ?? null
      parentTableCache.set(tbl, p)
      return p
    } catch {
      parentTableCache.set(tbl, null)
      return null
    }
  }

  // Walks the FK chain from a starting table up to the root collection table.
  // Returns: the chain of intermediate tables to JOIN, plus the root table.
  // Each chain[i] is JOINed via: t{i+1}.id = t{i}._parent_id.
  // The root's id is the document ID we want.
  async function walkToRoot(start: string): Promise<{ chain: string[]; root: string }> {
    const chain: string[] = []
    let current = start
    let safety = 0
    while (safety++ < 10) {
      const parent = await getParentTable(current)
      if (!parent) break
      chain.push(parent)
      current = parent
    }
    return { chain, root: current }
  }

  // Like getParentTable but follows the `parent_id` FK (used by _rels tables)
  // instead of `_parent_id` (used by regular sub-tables).
  const parentIdTargetCache = new Map<string, string | null>()
  async function getParentIdTarget(tbl: string): Promise<string | null> {
    if (parentIdTargetCache.has(tbl)) return parentIdTargetCache.get(tbl)!
    try {
      const r = await db.execute(
        sql.raw(
          `SELECT ccu.table_name AS p
           FROM information_schema.table_constraints tc
           JOIN information_schema.key_column_usage kcu ON kcu.constraint_name = tc.constraint_name AND kcu.table_schema = tc.table_schema
           JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name = tc.constraint_name AND ccu.table_schema = tc.table_schema
           WHERE tc.constraint_type = 'FOREIGN KEY'
             AND tc.table_schema = 'public'
             AND tc.table_name = '${tbl}'
             AND kcu.column_name = 'parent_id'
           LIMIT 1`,
        ),
      )
      const p = (r.rows?.[0] as { p?: string })?.p ?? null
      parentIdTargetCache.set(tbl, p)
      return p
    } catch {
      parentIdTargetCache.set(tbl, null)
      return null
    }
  }

  // ── 1+2. Search ALL FK columns referencing this collection ──
  // Find every column anywhere in the schema whose foreign key points to
  // <collection>.id, then walk each up to the root collection table.
  // This catches: direct upload fields (image_id, hero_image_id), single
  // relationships (category_id), polymorphic _rels (media_id), block-level
  // and inline-block _rels — regardless of column naming.
  try {
    const collectionTable = collection.replace(/-/g, '_')

    const fkColsResult = await db.execute(
      sql.raw(
        `SELECT kcu.table_name, kcu.column_name
         FROM information_schema.table_constraints tc
         JOIN information_schema.key_column_usage kcu ON kcu.constraint_name = tc.constraint_name AND kcu.table_schema = tc.table_schema
         JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name = tc.constraint_name AND ccu.table_schema = tc.table_schema
         WHERE tc.constraint_type = 'FOREIGN KEY'
           AND tc.table_schema = 'public'
           AND ccu.table_name = '${collectionTable}'
           AND ccu.column_name = 'id'`,
      ),
    )

    const fkCols = (fkColsResult.rows || []) as { table_name: string; column_name: string }[]
    debugErrors.push(
      `Layer 1+2: ${fkCols.length} FK columns reference ${collectionTable}.id: ${fkCols.map((c) => `${c.table_name}.${c.column_name}`).join(', ')}`,
    )

    for (const { table_name, column_name } of fkCols) {
      if (table_name.startsWith('_')) continue // version tables
      if (table_name === collectionTable && column_name === 'id') continue // self
      // Structural FKs — these point UP the parent chain, NOT references TO the collection
      if (column_name === '_parent_id' || column_name === 'parent_id') continue

      const isRels = table_name.endsWith('_rels')

      let startTable: string
      let initialJoin = ''
      if (isRels) {
        const parentTarget = await getParentIdTarget(table_name)
        if (!parentTarget) continue
        startTable = parentTarget
        initialJoin = ` JOIN "${table_name}" r ON r."parent_id" = t0."id"`
      } else {
        startTable = table_name
      }

      const { chain, root } = await walkToRoot(startTable)
      if (shouldSkip(root.replace(/_/g, '-'))) continue

      const lastAlias = chain.length > 0 ? `t${chain.length}` : 't0'
      const docIdExpr = `${lastAlias}."id"`
      const isSelfCollection = root === collectionTable
      const selfExclude = isSelfCollection ? ` AND ${docIdExpr} NOT IN (${idsStr})` : ''

      // For _rels, also fetch r.path for friendly field display
      const selectExtra = isRels ? `, r."path" AS path` : ''
      let q = `SELECT DISTINCT ${docIdExpr} AS doc_id${selectExtra} FROM "${startTable}" t0` + initialJoin
      for (let j = 0; j < chain.length; j++) {
        q += ` JOIN "${chain[j]}" t${j + 1} ON t${j + 1}."id" = t${j}."_parent_id"`
      }
      const whereCol = isRels ? `r."${column_name}"` : `t0."${column_name}"`
      q += ` WHERE ${whereCol} IN (${idsStr})${selfExclude} LIMIT 50`

      try {
        const rows = await db.execute(sql.raw(q))
        if (rows.rows?.length) {
          debugErrors.push(
            `HIT: ${table_name}.${column_name} → ${rows.rows.length} rows (root=${root})`,
          )
        }
        const rootSlug = root.replace(/_/g, '-')
        for (const row of (rows.rows || []) as { doc_id: number; path?: string }[]) {
          // Build a user-friendly field label:
          //   _rels with path: "layout.3.contacts" (use path column directly)
          //   direct FK on a block table: "block:image.image" (derive from table)
          //   else: fallback to "table.column"
          let label: string
          if (isRels && row.path) {
            label = row.path
          } else if (table_name.includes('_blocks_')) {
            const blockName = table_name.replace(/^.+_blocks_/, '')
            const fieldName = column_name.replace(/_id$/, '')
            label = `block:${blockName}.${fieldName}`
          } else {
            label = `${table_name}.${column_name}`
          }
          await addRef(rootSlug, row.doc_id, label)
        }
      } catch (e) {
        debugErrors.push(`Query error for ${table_name}.${column_name}: ${(e as Error).message}`)
      }
    }
  } catch (e) {
    debugErrors.push(`Layer 1+2 schema error: ${(e as Error).message}`)
  }

  // ── 3. Search Lexical rich text JSONB ──
  // Two structures to find inside JSONB:
  //   A) Lexical link/relationship nodes: { fields: { doc: { relationTo, value } } }
  //      or directly { relationTo, value } — handled by relationship-shape JSONPath
  //   B) Lexical inline blocks (BlocksFeature): { type: "block", fields: { blockType, <field>: <id|[ids]> } }
  //      Inline block relationships are stored ONLY in JSONB (no _rels table).
  //      We enumerate registered inline blocks and build a JSONPath for each
  //      block whose schema has a relationship/upload field referencing this collection.
  try {
    // Enumerate inline block fields that reference this collection
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const inlineBlocks = (await import('@/fields/inlineBlocksRegistry')).getRegisteredInlineBlocks()
    const inlineMatches: Array<{ blockSlug: string; fieldName: string }> = []
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function walkFields(fields: any[], blockSlug: string) {
      for (const field of fields) {
        if (field.type === 'relationship' || field.type === 'upload') {
          const rt = field.relationTo
          const matches = Array.isArray(rt) ? rt.includes(collection) : rt === collection
          if (matches) inlineMatches.push({ blockSlug, fieldName: field.name })
        }
      }
    }
    for (const block of inlineBlocks) {
      walkFields((block.fields || []) as unknown[] as never[], block.slug)
    }
    debugErrors.push(
      `Layer 3 inline matches: ${inlineMatches.map((m) => `${m.blockSlug}.${m.fieldName}`).join(', ') || '(none)'}`,
    )

    const jsonbResult = await db.execute(sql`
      SELECT table_name, column_name FROM information_schema.columns
      WHERE data_type = 'jsonb' AND table_schema = 'public'
    `)
    const allRows = (jsonbResult.rows || []) as { table_name: string; column_name: string }[]
    const jsonbRows = allRows.filter((r) => !r.table_name.startsWith('_'))
    debugErrors.push(
      `Layer 3: ${allRows.length} total JSONB cols, ${jsonbRows.length} after filter`,
    )

    // Build the JSONPath WHERE clause: combine relationship-shape AND inline-block-shape filters
    const idVariants = numericIds
      .map((id) => `@.value == ${id} || @.value == "${id}"`)
      .join(' || ')
    const relationshipPath = `$.** ? (@.relationTo == "${collection}" && (${idVariants}))`

    // Inline block JSONPaths: one per (blockSlug, fieldName) pair.
    // Match any "fields" object with the matching blockType AND the relationship value.
    const inlineIdChecks = numericIds.flatMap((id) => [id, `"${id}"`])
    const inlinePaths = inlineMatches.map(({ blockSlug, fieldName }) => {
      // Check single value, array element, polymorphic { value }, polymorphic array { value }
      const valueChecks = inlineIdChecks
        .map(
          (v) =>
            `@.${fieldName} == ${v} || @.${fieldName}[*] == ${v} || @.${fieldName}.value == ${v} || @.${fieldName}[*].value == ${v}`,
        )
        .join(' || ')
      return `$.**.fields ? (@.blockType == "${blockSlug}" && (${valueChecks}))`
    })

    const allPaths = [relationshipPath, ...inlinePaths]

    for (const { table_name, column_name } of jsonbRows) {
      const rtSlug = tableToSlug(table_name)
      if (shouldSkip(rtSlug)) continue

      const { chain, root: rootTable } = await walkToRoot(table_name)
      const lastAlias = chain.length > 0 ? `t${chain.length}` : 't0'
      const docIdExpr = `${lastAlias}."id"`

      // Sum match counts across all JSONPaths (relationship + inline-block shapes).
      // jsonb_path_query_array returns ALL matches; array length = how many references
      // to our target IDs are inside this single JSONB column for this row.
      const hitsExpr = allPaths
        .map(
          (p) =>
            `jsonb_array_length(jsonb_path_query_array(t0."${column_name}", '${p}'))`,
        )
        .join(' + ')

      let joinSql = `SELECT DISTINCT ${docIdExpr} AS doc_id, (${hitsExpr}) AS hits FROM "${table_name}" t0`
      for (let j = 0; j < chain.length; j++) {
        joinSql += ` JOIN "${chain[j]}" t${j + 1} ON t${j + 1}."id" = t${j}."_parent_id"`
      }
      joinSql += ` WHERE (${hitsExpr}) > 0 LIMIT 30`

      try {
        const rows = await db.execute(sql.raw(joinSql))
        if (!rows.rows?.length) continue

        const sourceSlug = rootTable.replace(/_/g, '-')
        debugErrors.push(`Layer 3 HIT: ${table_name}.${column_name} → ${rows.rows.length} rows`)
        for (const row of (rows.rows || []) as { doc_id: number; hits: number }[]) {
          await addRef(sourceSlug, row.doc_id, `rich text (${column_name})`, Number(row.hits) || 1)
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
  // Payload's Drizzle adapter leaves orphaned _rels rows after block edits
  // (e.g., layout[15] used to be a LinkCard with an `items` array, now it's an
  // Image — _rels still contains rows for "layout.15.items.3.link.reference"
  // even though that path no longer exists in the doc). Walk the path and
  // confirm the resolved value still contains our target ID.
  const verified: Ref[] = []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const docCache = new Map<string, any>()

  // Recursively check whether `v` references one of our target IDs.
  // Handles primitives, polymorphic { value, relationTo }, populated { id, ... }, arrays.
  function valueContainsId(v: unknown): boolean {
    if (v == null) return false
    if (Array.isArray(v)) return v.some((e) => valueContainsId(e))
    if (typeof v === 'object') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const o = v as any
      if (o.value != null && numericIds.includes(Number(o.value))) return true
      if (o.id != null && numericIds.includes(Number(o.id))) return true
      return false
    }
    return numericIds.includes(Number(v))
  }

  for (const ref of refs) {
    if (ref.isGlobal) {
      verified.push(ref)
      continue
    }

    // SQL-verified refs (FK joined): block: prefix, rich text, or single-segment
    const f = ref.sourceField
    if (f.startsWith('block:') || f.includes('rich text') || !f.includes('.')) {
      verified.push(ref)
      continue
    }

    // Walk the doc path to verify the row isn't orphaned
    const cacheKey = `${ref.sourceSlug}:${ref.docId}`
    let doc = docCache.get(cacheKey)
    if (doc === undefined) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        doc = await payload.findByID({
          collection: ref.sourceSlug as any,
          id: ref.docId as number,
          depth: 0,
        })
      } catch {
        doc = null
      }
      docCache.set(cacheKey, doc)
    }
    if (!doc) {
      debugErrors.push(`Stale: ${ref.sourceSlug}#${ref.docId} doc missing (${f})`)
      continue
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = doc
    let broken = false
    for (const part of f.split('.')) {
      if (current == null) {
        broken = true
        break
      }
      if (Array.isArray(current)) {
        const idx = parseInt(part, 10)
        if (isNaN(idx) || idx >= current.length) {
          broken = true
          break
        }
        current = current[idx]
      } else if (typeof current === 'object') {
        current = current[part]
      } else {
        broken = true
        break
      }
    }

    if (broken) {
      debugErrors.push(`Stale: ${ref.sourceSlug}#${ref.docId} path="${f}" — path no longer exists`)
      continue
    }
    if (!valueContainsId(current)) {
      debugErrors.push(
        `Stale: ${ref.sourceSlug}#${ref.docId} path="${f}" — value=${JSON.stringify(current)?.slice(0, 60)}`,
      )
      continue
    }
    verified.push(ref)
  }

  return NextResponse.json({
    refs: verified,
    ...(debugErrors.length > 0 && { debug: debugErrors }),
  })
}
