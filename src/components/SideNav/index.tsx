import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/utilities/ui'
import type { NavItem } from '@/utilities/resolveNavUrl'
import { resolveNavItemUrl, localizeHref } from '@/utilities/resolveNavUrl'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation } from '@/payload-types'

interface SideNavProps {
  parent: NavItem | null
  siblings: NavItem[]
  current: NavItem | null
  locale: string
}

export const SideNav: React.FC<SideNavProps> = async ({ parent, siblings, current, locale }) => {
  const currentPageId =
    current?.page && typeof current.page === 'object' ? current.page.id : current?.page
  const ui = (await getCachedGlobal('ui-translations', 0, locale as 'sk' | 'en')()) as UiTranslation

  return (
    <nav aria-label={ui?.sectionNavigationAriaLabel || 'Section navigation'} className="flex flex-col gap-3 w-full">
      {/* Back to parent */}
      {parent && (() => {
        const parentHref = resolveNavItemUrl(parent, locale)
        const content = (
          <>
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{parent.label}</span>
          </>
        )

        return parentHref ? (
          <Link
            href={localizeHref(parentHref, locale)}
            className="flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            {content}
          </Link>
        ) : (
          <span className="flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground">
            {content}
          </span>
        )
      })()}

      {/* Sibling links */}
      {siblings.map((sibling, index) => {
        const href = resolveNavItemUrl(sibling, locale)
        const siblingPageId =
          sibling.page && typeof sibling.page === 'object' ? sibling.page.id : sibling.page
        const isActive = siblingPageId != null && siblingPageId === currentPageId

        return href ? (
          <Link
            key={sibling.id || index}
            href={localizeHref(href, locale)}
            className={cn(
              'block px-5 py-3 transition-colors',
              isActive
                ? 'bg-foreground text-background'
                : 'bg-secondary text-foreground hover:bg-border',
            )}
            aria-current={isActive ? 'page' : undefined}
          >
            {sibling.label}
          </Link>
        ) : (
          <span
            key={sibling.id || index}
            className="block px-5 py-3 bg-secondary text-foreground"
          >
            {sibling.label}
          </span>
        )
      })}
    </nav>
  )
}
