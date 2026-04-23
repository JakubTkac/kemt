import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'

interface BrokenRef {
  collection: string
  docId: number
  docTitle: string
  field: string
  missingMediaIds: number[]
}

const SKIP_TABLES = new Set([
  'search',
  'search_results',
  'payload_locked_documents',
  'payload_preferences',
  'payload_migrations',
  'redirects',
  'forms',
  'form_submissions',
])

function tableToSlug(t: string): string {
  return t
    .replace(/_rels$/, '')
    .replace(/_blocks_.*/, '')
    .replace(/_locales$/, '')
    .replace(/_/g, '-')
}

export async function POST(request: NextRequest) {
  const payload = await getPayload({ config: configPromise })
  const cookieHeader = request.headers.get('cookie')
  if (!cookieHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const headers = new Headers()
    headers.set('cookie', cookieHeader)
    const { user } = await payload.auth({ headers })
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = payload.db?.drizzle
  if (!db) return NextResponse.json({ broken: [] })

  const mediaResult = await db.execute(sql.raw(`SELECT id FROM media`))
  const validIds = new Set((mediaResult.rows as { id: number }[]).map((r) => r.id))

  if (validIds.size === 0) return NextResponse.json({ broken: [] })

  const broken: BrokenRef[] = []
  const titleCache = new Map<string, string>()

  async function resolveTitle(slug: string, id: number): Promise<string> {
    const key = `${slug}:${id}`
    if (titleCache.has(key)) return titleCache.get(key)!
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const doc = await payload.findByID({
        collection: slug as any,
        id,
        depth: 0,
        select: { title: true, name: true, slug: true, filename: true },
      })
      const d = doc as unknown as Record<string, unknown>
      const title = (d.title || d.name || d.filename || d.slug || `#${id}`) as string
      titleCache.set(key, title)
      return title
    } catch {
      return `#${id}`
    }
  }

  const allFkResult = await db.execute(
    sql.raw(
      `SELECT tc.table_name AS src, kcu.column_name AS col, ccu.table_name AS tgt
     FROM information_schema.table_constraints tc
     JOIN information_schema.key_column_usage kcu ON kcu.constraint_name = tc.constraint_name AND kcu.table_schema = tc.table_schema
     JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name = tc.constraint_name AND ccu.table_schema = tc.table_schema
     WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_schema = 'public'`,
    ),
  )
  const parentTable = new Map<string, string>()
  const parentIdTable = new Map<string, string>()
  const mediaFkCols: { table: string; column: string }[] = []

  for (const row of allFkResult.rows as { src: string; col: string; tgt: string }[]) {
    if (row.col === '_parent_id') parentTable.set(row.src, row.tgt)
    if (row.col === 'parent_id') parentIdTable.set(row.src, row.tgt)
    if (
      row.tgt === 'media' &&
      row.col !== '_parent_id' &&
      row.col !== 'parent_id' &&
      row.col !== 'id'
    ) {
      mediaFkCols.push({ table: row.src, column: row.col })
    }
  }

  function walkToRoot(start: string): { chain: string[]; root: string } {
    const chain: string[] = []
    let current = start
    while (chain.length < 10) {
      const parent = parentTable.get(current)
      if (!parent) break
      chain.push(parent)
      current = parent
    }
    return { chain, root: current }
  }

  for (const { table, column } of mediaFkCols) {
    if (table.startsWith('_')) continue
    const isRels = table.endsWith('_rels')

    let startTable: string
    let initialJoin = ''
    if (isRels) {
      const target = parentIdTable.get(table)
      if (!target) continue
      startTable = target
      initialJoin = ` JOIN "${table}" r ON r."parent_id" = t0."id"`
    } else {
      startTable = table
    }

    const { chain, root } = walkToRoot(startTable)
    const rootSlug = root.replace(/_/g, '-')
    if (SKIP_TABLES.has(root)) continue

    const lastAlias = chain.length > 0 ? `t${chain.length}` : 't0'
    const docIdExpr = `${lastAlias}."id"`
    const fkCol = isRels ? `r."${column}"` : `t0."${column}"`

    let q =
      `SELECT DISTINCT ${docIdExpr} AS doc_id, ${fkCol} AS media_id FROM "${startTable}" t0` +
      initialJoin
    for (let j = 0; j < chain.length; j++) {
      q += ` JOIN "${chain[j]}" t${j + 1} ON t${j + 1}."id" = t${j}."_parent_id"`
    }
    q += ` WHERE ${fkCol} IS NOT NULL LIMIT 500`

    try {
      const rows = await db.execute(sql.raw(q))
      for (const row of (rows.rows || []) as { doc_id: number; media_id: number }[]) {
        if (!validIds.has(row.media_id)) {
          let field: string
          if (isRels) field = `${table}.${column}`
          else if (table.includes('_blocks_')) {
            field = `block:${table.replace(/^.+_blocks_/, '')}.${column.replace(/_id$/, '')}`
          } else {
            field = column.replace(/_id$/, '')
          }
          const title = await resolveTitle(rootSlug, row.doc_id)
          broken.push({
            collection: rootSlug,
            docId: row.doc_id,
            docTitle: title,
            field,
            missingMediaIds: [row.media_id],
          })
        }
      }
    } catch {}
  }

  const jsonbResult = await db.execute(sql`
    SELECT table_name, column_name FROM information_schema.columns
    WHERE data_type = 'jsonb' AND table_schema = 'public'
  `)
  const jsonbCols = (jsonbResult.rows as { table_name: string; column_name: string }[]).filter(
    (r) => !r.table_name.startsWith('_'),
  )

  const mediaPath = `$.** ? (@.relationTo == "media")`

  for (const { table_name, column_name } of jsonbCols) {
    if (SKIP_TABLES.has(table_name.replace(/_/g, '-'))) continue
    const { chain, root } = walkToRoot(table_name)
    const rootSlug = root.replace(/_/g, '-')
    if (SKIP_TABLES.has(root)) continue

    const lastAlias = chain.length > 0 ? `t${chain.length}` : 't0'
    const docIdExpr = `${lastAlias}."id"`

    let q = `SELECT ${docIdExpr} AS doc_id, jsonb_path_query_array(t0."${column_name}", '${mediaPath}') AS matches FROM "${table_name}" t0`
    for (let j = 0; j < chain.length; j++) {
      q += ` JOIN "${chain[j]}" t${j + 1} ON t${j + 1}."id" = t${j}."_parent_id"`
    }
    q += ` WHERE jsonb_path_exists(t0."${column_name}", '${mediaPath}') LIMIT 500`

    try {
      const rows = await db.execute(sql.raw(q))
      for (const row of (rows.rows || []) as { doc_id: number; matches: unknown }[]) {
        const matches = (
          typeof row.matches === 'string' ? JSON.parse(row.matches) : row.matches
        ) as { value: unknown }[]
        const missing = matches.map((m) => Number(m.value)).filter((id) => id && !validIds.has(id))
        if (missing.length > 0) {
          const title = await resolveTitle(rootSlug, row.doc_id)
          broken.push({
            collection: rootSlug,
            docId: row.doc_id,
            docTitle: title,
            field: `rich text (${column_name})`,
            missingMediaIds: [...new Set(missing)],
          })
        }
      }
    } catch {}
  }

  const deduped = new Map<string, BrokenRef>()
  for (const ref of broken) {
    const key = `${ref.collection}:${ref.docId}:${ref.field}`
    const existing = deduped.get(key)
    if (existing) {
      existing.missingMediaIds = [...new Set([...existing.missingMediaIds, ...ref.missingMediaIds])]
    } else {
      deduped.set(key, ref)
    }
  }

  return NextResponse.json({ broken: Array.from(deduped.values()) })
}
