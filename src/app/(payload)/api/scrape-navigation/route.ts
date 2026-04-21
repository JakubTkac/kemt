import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

// ─── Types ───

type NavItem = {
  label: string
  type: 'reference' | 'custom' | 'group'
  page?: number
  url?: string
  newTab?: boolean
  c1?: NavItem[]
  c2?: NavItem[]
}

type PageMatch = {
  /** Match by `pageType` (e.g. 'home', 'contactIndex'). Tried first. */
  pageType?: string
  /** Slug candidates tried in order. Exact match first, then `startsWith`. */
  slugs?: string[]
  /** Title substrings tried last (case-insensitive, matched against title in any locale). */
  titleContains?: string[]
}

type NavSpec = {
  key: string
  type: 'reference' | 'custom' | 'group'
  labelSk: string
  labelEn: string
  /** Multi-strategy page matcher; if all strategies fail, item degrades to `group`. */
  match?: PageMatch
  /** Pre-resolved page id — bypasses `match` (used for dynamically-built items). */
  pageId?: number
  url?: string
  newTab?: boolean
  children?: NavSpec[]
}

// ─── Source-site menu, faithful to https://kps.fei.tuke.sk/ ───

const NAV_SPEC: NavSpec[] = [
  {
    key: 'home',
    type: 'reference',
    labelSk: 'Domov',
    labelEn: 'Home',
    match: { pageType: 'home', slugs: ['home', 'domov', 'o-katedre'] },
  },
  {
    key: 'staff',
    type: 'reference',
    labelSk: 'Pracovníci',
    labelEn: 'Staff',
    match: {
      pageType: 'contactIndex',
      slugs: ['kontakty', 'pracovnici', 'zamestnanci', 'staff', 'contacts'],
      titleContains: ['kontakt', 'pracovn', 'staff'],
    },
    children: [
      { key: 'staff-management', type: 'group', labelSk: 'Vedenie katedry', labelEn: 'Department Management' },
      { key: 'staff-profs', type: 'group', labelSk: 'Profesori', labelEn: 'Professors' },
      { key: 'staff-docents', type: 'group', labelSk: 'Docenti', labelEn: 'Associate Professors' },
      { key: 'staff-vav', type: 'group', labelSk: 'Výskumníci', labelEn: 'Researchers' },
      { key: 'staff-assist', type: 'group', labelSk: 'Asistenti', labelEn: 'Assistants' },
      { key: 'staff-phd', type: 'group', labelSk: 'Doktorandi', labelEn: 'PhD Students' },
    ],
  },
  {
    key: 'labs',
    type: 'group',
    labelSk: 'Laboratóriá',
    labelEn: 'Laboratories',
    // children injected dynamically from DB by buildLabChildren()
  },
  {
    key: 'about',
    type: 'reference',
    labelSk: 'O katedre',
    labelEn: 'About the Department',
    match: {
      slugs: ['o-katedre', 'about', 'about-the-department', 'about-us'],
      titleContains: ['o katedre', 'about'],
    },
  },
  {
    key: 'links',
    type: 'reference',
    labelSk: 'Odkazy',
    labelEn: 'Links',
    match: {
      slugs: ['odkazy', 'linky', 'links'],
      titleContains: ['odkazy', 'linky', 'links'],
    },
  },
]

// ─── Page snapshot loader (locale-aware) ───

type PageSnapshot = {
  id: number
  slug: string | null
  title: string | null
  pageType: string | null
  locale: 'sk' | 'en'
}

async function loadAllPages(
  payload: Awaited<ReturnType<typeof getPayload>>,
): Promise<PageSnapshot[]> {
  const all: PageSnapshot[] = []
  for (const locale of ['sk', 'en'] as const) {
    const res = await payload.find({
      collection: 'pages',
      limit: 0, // disable internal limit; rely on pagination:false
      depth: 0,
      pagination: false,
      locale,
    })
    for (const p of res.docs) {
      all.push({
        id: p.id,
        slug: (p.slug as string) ?? null,
        title: (p.title as string) ?? null,
        pageType: (p.pageType as string) ?? null,
        locale,
      })
    }
  }
  return all
}

/**
 * Pulls every "lab" page (slug starts with `laboratorium`) from the snapshot,
 * dedupes across locales, alphabetises, and turns each into a NavSpec child.
 */
function buildLabChildren(pages: PageSnapshot[]): NavSpec[] {
  const byId = new Map<number, { titleSk: string; titleEn: string }>()
  for (const p of pages) {
    if (!p.slug?.startsWith('laboratorium')) continue
    const entry = byId.get(p.id) ?? { titleSk: '', titleEn: '' }
    if (p.locale === 'sk') entry.titleSk = p.title ?? ''
    else entry.titleEn = p.title ?? ''
    byId.set(p.id, entry)
  }

  return [...byId.entries()]
    .sort((a, b) => (a[1].titleSk || '').localeCompare(b[1].titleSk || '', 'sk'))
    .map<NavSpec>(([id, t]) => ({
      key: `lab-${id}`,
      type: 'reference',
      labelSk: t.titleSk || t.titleEn || `Lab #${id}`,
      labelEn: t.titleEn || t.titleSk || `Lab #${id}`,
      pageId: id,
    }))
}

// ─── Page matcher ───

function findPage(pages: PageSnapshot[], match: PageMatch): number | null {
  // 1) pageType (most reliable for typed pages like 'home', 'contactIndex')
  if (match.pageType) {
    const hit = pages.find((p) => p.pageType === match.pageType)
    if (hit) return hit.id
  }

  // 2) Exact slug match (any locale)
  if (match.slugs?.length) {
    for (const slug of match.slugs) {
      const exact = pages.find((p) => p.slug === slug)
      if (exact) return exact.id
    }
    // 3) Slug startsWith (catches uniqueness suffixes like `o-katedre-1`)
    for (const slug of match.slugs) {
      const starts = pages.find((p) => p.slug?.startsWith(slug))
      if (starts) return starts.id
    }
  }

  // 4) Title contains (case-insensitive, any locale)
  if (match.titleContains?.length) {
    for (const needle of match.titleContains) {
      const lc = needle.toLowerCase()
      const hit = pages.find((p) => p.title?.toLowerCase().includes(lc))
      if (hit) return hit.id
    }
  }

  return null
}

// ─── Tree builder ───

function buildNavTree(
  spec: NavSpec[],
  pages: PageSnapshot[],
  locale: 'sk' | 'en',
  depth: number = 1,
): NavItem[] {
  return spec.map((s) => {
    const label = locale === 'sk' ? s.labelSk : s.labelEn

    let item: NavItem = { label, type: 'group' }

    if (s.type === 'reference') {
      const id = s.pageId ?? (s.match ? findPage(pages, s.match) : null)
      if (id) {
        item = { label, type: 'reference', page: id }
      } else {
        item = { label, type: 'group' }
      }
    } else if (s.type === 'custom') {
      item = { label, type: 'custom', url: s.url ?? '#', newTab: s.newTab ?? false }
    } else {
      item = { label, type: 'group' }
    }

    if (s.children?.length) {
      const childField = depth === 1 ? 'c1' : 'c2'
      ;(item as Record<string, unknown>)[childField] = buildNavTree(
        s.children,
        pages,
        locale,
        depth + 1,
      )
    }
    return item
  })
}

// ─── EN pass: reuse SK row ids so Payload UPDATES rows instead of recreating them ───

type ResultRow = {
  id?: string
  c1?: ResultRow[]
  c2?: ResultRow[]
}

function buildEnItemsFromResult(
  spec: NavSpec[],
  rows: ResultRow[],
  depth: number = 1,
): Array<Record<string, unknown>> {
  return spec.map((s, i) => {
    const row = rows[i] ?? {}
    const out: Record<string, unknown> = {
      label: s.labelEn,
    }
    // Preserve the row identity assigned by the SK pass
    if (row.id) out.id = row.id

    if (s.children?.length) {
      const childField = depth === 1 ? 'c1' : 'c2'
      const childRows = (row[childField as 'c1' | 'c2'] as ResultRow[]) ?? []
      out[childField] = buildEnItemsFromResult(s.children, childRows, depth + 1)
    }
    return out
  })
}

// ─── Main route ───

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

  const log: string[] = []
  const addLog = (m: string) => log.push(m)

  try {

    const pages = await loadAllPages(payload)
    addLog(`Loaded ${pages.length} page snapshots (across SK + EN locales)`)

    // Inject lab pages dynamically as children of the Laboratóriá item
    const spec = NAV_SPEC.map((s) => {
      if (s.key === 'labs') {
        const labChildren = buildLabChildren(pages)
        addLog(`  ⛁ injecting ${labChildren.length} lab pages under Laboratóriá`)
        return { ...s, children: labChildren }
      }
      return s
    })

    // Resolve top-level spec entries; report what we matched (or didn't)
    const resolution: Record<string, number | 'group'> = {}
    const walkSpec = (items: NavSpec[]) => {
      for (const s of items) {
        if (s.type === 'reference') {
          const id = s.pageId ?? (s.match ? findPage(pages, s.match) : null)
          resolution[s.key] = id ?? 'group'
          if (id) addLog(`  ✓ ${s.key} → page id ${id}`)
          else addLog(`  · ${s.key} → no match, will render as group`)
        }
        if (s.children) walkSpec(s.children)
      }
    }
    walkSpec(spec)

    const itemsSk = buildNavTree(spec, pages, 'sk')

    addLog(`Writing navigation: ${itemsSk.length} top-level items...`)

    // Pass 1 — write SK labels and the full structure. Payload assigns a unique
    // `id` to every array row, returned in the result.
    const skResult = await payload.updateGlobal({
      slug: 'main-navigation',
      locale: 'sk',
      data: { items: itemsSk },
      depth: 0,
    })
    addLog('  SK navigation updated')

    // Pass 2 — re-write items in EN locale, but reuse the row `id`s from pass 1.
    // Without `id`, Payload would delete + recreate every row, wiping SK labels.
    const itemsEn = buildEnItemsFromResult(spec, (skResult.items as ResultRow[]) ?? [])
    await payload.updateGlobal({
      slug: 'main-navigation',
      locale: 'en',
      data: { items: itemsEn },
      depth: 0,
    })
    addLog('  EN navigation updated')

    return NextResponse.json({
      success: true,
      itemsCount: itemsSk.length,
      resolution,
      log,
    })
  } catch (e) {
    addLog(`FATAL ERROR: ${e instanceof Error ? e.message : String(e)}`)
    return NextResponse.json(
      { success: false, error: e instanceof Error ? e.message : 'Unknown error', log },
      { status: 500 },
    )
  }
}
