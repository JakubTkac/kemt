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
    <nav
      aria-label={ui?.sectionNavigationAriaLabel || 'Section navigation'}
      className="flex w-full flex-col gap-nav-item-gap"
    >
      {parent &&
        (() => {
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
              className="flex items-center gap-sp-xs bg-primary px-px py-py-sm text-block-base text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {content}
            </Link>
          ) : (
            <span className="flex items-center gap-sp-xs bg-primary px-px py-py-sm text-block-base text-primary-foreground">
              {content}
            </span>
          )
        })()}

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
              'block px-px py-py-sm text-block-base transition-colors',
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
            className="block bg-secondary px-px py-py-sm text-block-base text-foreground"
          >
            {sibling.label}
          </span>
        )
      })}
    </nav>
  )
}
