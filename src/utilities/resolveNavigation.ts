import { type NavItem, resolveNavItemUrl, getNavChildren } from './resolveNavUrl'

export interface BreadcrumbItem {
  label: string
  href: string | null
}

export interface NavigationContext {
  /** Breadcrumb trail from root to current item (inclusive) */
  breadcrumbs: BreadcrumbItem[]
  /** Siblings at the same level (including the current item) */
  siblings: NavItem[]
  /** Children of the current item */
  children: NavItem[]
  /** The parent item (null if top-level) */
  parent: NavItem | null
  /** The matched item itself */
  current: NavItem | null
}

/**
 * Searches the navigation tree for an item whose page reference
 * matches the given pageId. Returns full NavigationContext with
 * breadcrumbs, siblings, children, and parent.
 */
export function resolveNavigationContext(
  items: NavItem[],
  pageId: number,
  locale: string = 'sk',
): NavigationContext | null {
  const trail: NavItem[] = []

  function search(
    nodes: NavItem[],
    parent: NavItem | null,
  ): { found: NavItem; siblings: NavItem[]; parent: NavItem | null } | null {
    for (const node of nodes) {
      const nodePageId =
        node.page && typeof node.page === 'object' ? node.page.id : node.page

      if (node.type === 'reference' && nodePageId === pageId) {
        trail.push(node)
        return { found: node, siblings: nodes, parent }
      }

      const nodeChildren = getNavChildren(node)
      if (nodeChildren.length > 0) {
        trail.push(node)
        const result = search(nodeChildren, node)
        if (result) return result
        trail.pop()
      }
    }
    return null
  }

  const result = search(items, null)

  if (!result) return null

  return {
    breadcrumbs: trail.map((item) => ({
      label: item.label,
      href: resolveNavItemUrl(item, locale),
    })),
    siblings: result.siblings,
    children: getNavChildren(result.found),
    parent: result.parent,
    current: result.found,
  }
}
