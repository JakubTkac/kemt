import type { Page } from '@/payload-types'
import { getArchiveListingUrl } from '@/utilities/getCollectionUrl'

/**
 * Ergonomic type for a navigation item.
 * Each nesting level uses a different field name for children (c1-c9)
 * to avoid Drizzle DB relation name collisions.
 */
export interface NavItem {
  label: string
  type: 'reference' | 'custom' | 'group' | 'archive'
  page?: Page | number | null
  archivePage?: string | null
  url?: string | null
  newTab?: boolean | null
  c1?: NavItem[] | null
  c2?: NavItem[] | null
  c3?: NavItem[] | null
  c4?: NavItem[] | null
  c5?: NavItem[] | null
  c6?: NavItem[] | null
  c7?: NavItem[] | null
  c8?: NavItem[] | null
  c9?: NavItem[] | null
  id?: string | null
}

export interface ResolvedNavLink {
  label: string
  href: string | null
  newTab: boolean
  children: ResolvedNavLink[]
}

/** All possible child field names, ordered by depth level */
const CHILD_FIELDS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'] as const

/**
 * Returns the children of a nav item regardless of which
 * depth-specific field name is used (c1, c2, ... c9).
 */
export function getNavChildren(item: NavItem): NavItem[] {
  for (const field of CHILD_FIELDS) {
    const children = item[field]
    if (children && children.length > 0) {
      return children as NavItem[]
    }
  }
  return []
}

/**
 * Resolves a navigation item to a URL string or null.
 * - reference: derives URL from page.slug (flat scheme: /{slug}, / for home)
 * - archive: locale-aware archive listing path
 * - custom: returns the raw url
 * - group: returns null (not clickable)
 */
export function resolveNavItemUrl(item: NavItem, locale: string = 'sk'): string | null {
  switch (item.type) {
    case 'reference': {
      if (item.page && typeof item.page === 'object' && 'slug' in item.page) {
        return item.page.slug === 'home' ? '/' : `/${item.page.slug}`
      }
      return null
    }
    case 'archive':
      return item.archivePage ? getArchiveListingUrl(item.archivePage, locale) : null
    case 'custom':
      return item.url || null
    case 'group':
    default:
      return null
  }
}

/**
 * Prepends the locale prefix to a navigation href.
 */
export function localizeHref(href: string, locale: string): string {
  return href === '/' ? `/${locale}` : `/${locale}${href}`
}

/**
 * Recursively resolves a navigation tree into ResolvedNavLink objects.
 * Pre-processes the tree so components don't need to handle Payload relationships.
 */
export function resolveNavTree(items: NavItem[], locale: string = 'sk'): ResolvedNavLink[] {
  return items.map((item) => ({
    label: item.label,
    href: resolveNavItemUrl(item, locale),
    newTab: item.type === 'custom' && item.newTab === true,
    children: resolveNavTree(getNavChildren(item), locale),
  }))
}
