import React from 'react'
import Link from 'next/link'
import { Home } from 'lucide-react'
import type { BreadcrumbItem } from '@/utilities/resolveNavigation'
import { localizeHref } from '@/utilities/resolveNavUrl'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation } from '@/payload-types'

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  locale: string
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = async ({ items, locale }) => {
  if (!items || items.length === 0) return null

  const ui = (await getCachedGlobal('ui-translations', 0, locale as 'sk' | 'en')()) as UiTranslation

  return (
    <nav aria-label={ui?.breadcrumbAriaLabel || 'Breadcrumb'} className="pt-6 pb-2">
      <ol className="flex items-center flex-wrap gap-y-0 gap-2 sm:gap-6 text-base text-foreground">
        {/* Home */}
        <li>
          <Link
            href={`/${locale}`}
            className="inline-flex items-center px-2 py-1 hover:bg-card rounded transition-colors"
            aria-label={ui?.homeAriaLabel || 'Home'}
          >
            <Home className="w-4 h-4" fill="currentColor" aria-hidden="true" />
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <React.Fragment key={index}>
              <li aria-hidden="true">/</li>
              <li>
                {isLast || !item.href ? (
                  <span
                    className="px-2 py-1"
                    {...(isLast ? { 'aria-current': 'location' as const } : {})}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={localizeHref(item.href, locale)}
                    className="px-2 py-1 hover:bg-card rounded transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
