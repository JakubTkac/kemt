import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

type NavRow = {
  id?: string
  label?: string
  type?: 'reference' | 'archive' | 'custom' | 'group'
  page?: number | Record<string, unknown> | null
  archivePage?: 'articles' | 'contacts' | 'subjects' | 'events' | null
  url?: string
  newTab?: boolean
  c1?: NavRow[] | null
  c2?: NavRow[] | null
  c3?: NavRow[] | null
  c4?: NavRow[] | null
  c5?: NavRow[] | null
  c6?: NavRow[] | null
  c7?: NavRow[] | null
  c8?: NavRow[] | null
  c9?: NavRow[] | null
}

const childFields = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'] as const
const sideChildFields = ['c1', 'c2', 'c3'] as const
const sideNavigationSlug = 'side-navigation' as const
const locales = ['sk', 'en'] as const

function trimToSideDepth(items: NavRow[] | null | undefined, depth = 1): NavRow[] {
  if (!items?.length) return []

  return items.map((item) => {
    const next: NavRow = { ...item }

    for (const field of childFields) {
      delete next[field]
    }

    if (depth < 4) {
      const sourceChildField = childFields[depth - 1]
      const targetChildField = sideChildFields[depth - 1]
      const children = item[sourceChildField]

      if (children?.length && targetChildField) {
        next[targetChildField] = trimToSideDepth(children, depth + 1)
      }
    }

    return next
  })
}

function buildLocalizedPatch(source: NavRow[], target: NavRow[], depth = 1): NavRow[] {
  return source.map((sourceItem, index) => {
    const targetItem = target[index]
    const patch: NavRow = {
      id: targetItem?.id,
      label: sourceItem.label,
      url: sourceItem.url,
    }

    if (depth < 4) {
      const childField = sideChildFields[depth - 1]
      const sourceChildren = sourceItem[childField] || []
      const targetChildren = targetItem?.[childField] || []

      if (sourceChildren.length && childField) {
        patch[childField] = buildLocalizedPatch(sourceChildren, targetChildren, depth + 1)
      }
    }

    return patch
  })
}

function mergeSelectedItems(currentItems: NavRow[], sourceItems: NavRow[], indices: number[]) {
  const next = trimToSideDepth(currentItems)

  for (const index of indices) {
    const sourceItem = sourceItems[index]
    if (!sourceItem) continue

    const item = trimToSideDepth([sourceItem])[0]
    if (index < next.length) {
      next[index] = item
    } else {
      next.push(item)
    }
  }

  return next
}

function parseLocale(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get('locale')
  return locales.includes(raw as (typeof locales)[number]) ? (raw as (typeof locales)[number]) : 'sk'
}

function parseIndices(value: unknown, maxLength: number) {
  if (!Array.isArray(value)) return []

  return Array.from(
    new Set(
      value
        .map((index) => Number(index))
        .filter((index) => Number.isInteger(index) && index >= 0 && index < maxLength),
    ),
  ).sort((a, b) => a - b)
}

async function authenticate(request: NextRequest, payload: Awaited<ReturnType<typeof getPayload>>) {
  const cookieHeader = request.headers.get('cookie')
  if (!cookieHeader) return false

  try {
    const headers = new Headers()
    headers.set('cookie', cookieHeader)
    const { user } = await payload.auth({ headers })
    return Boolean(user)
  } catch {
    return false
  }
}

export async function GET(request: NextRequest) {
  const payload = await getPayload({ config: configPromise })

  if (!(await authenticate(request, payload))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const locale = parseLocale(request)
    const [mainNavigation, sideNavigation] = await Promise.all([
      payload.findGlobal({
        slug: 'main-navigation',
        locale,
        depth: 0,
      }),
      payload.findGlobal({
        slug: sideNavigationSlug,
        locale,
        depth: 0,
      }),
    ])

    const mainItems = ((mainNavigation.items as NavRow[]) || []).map((item, index) => {
      const currentItem = ((sideNavigation.items as NavRow[]) || [])[index]
      return {
        index,
        label: item.label || `Item ${index + 1}`,
        currentLabel: currentItem?.label || null,
        mode: currentItem ? 'replace' : 'append',
      }
    })

    return NextResponse.json({ success: true, items: mainItems })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  const payload = await getPayload({ config: configPromise })

  if (!(await authenticate(request, payload))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json().catch(() => ({}))

    const [mainSk, mainEn, sideSk, sideEn] = await Promise.all([
      payload.findGlobal({
        slug: 'main-navigation',
        locale: 'sk',
        depth: 0,
      }),
      payload.findGlobal({
        slug: 'main-navigation',
        locale: 'en',
        depth: 0,
      }),
      payload.findGlobal({
        slug: sideNavigationSlug,
        locale: 'sk',
        depth: 0,
      }),
      payload.findGlobal({
        slug: sideNavigationSlug,
        locale: 'en',
        depth: 0,
      }),
    ])

    const mainItemsSk = (mainSk.items as NavRow[]) || []
    const selectedIndices = parseIndices(body.indices, mainItemsSk.length)

    if (selectedIndices.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No navigation items selected' },
        { status: 400 },
      )
    }

    const itemsSk = mergeSelectedItems(
      (sideSk.items as NavRow[]) || [],
      mainItemsSk,
      selectedIndices,
    )

    const skResult = await payload.updateGlobal({
      slug: sideNavigationSlug,
      locale: 'sk',
      depth: 0,
      data: { items: itemsSk },
    })

    const itemsEn = mergeSelectedItems(
      (sideEn.items as NavRow[]) || [],
      (mainEn.items as NavRow[]) || [],
      selectedIndices,
    )
    await payload.updateGlobal({
      slug: sideNavigationSlug,
      locale: 'en',
      depth: 0,
      data: { items: buildLocalizedPatch(itemsEn, (skResult.items as NavRow[]) || []) },
    })

    return NextResponse.json({
      success: true,
      itemsCount: selectedIndices.length,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 },
    )
  }
}
