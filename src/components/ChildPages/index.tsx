'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ExternalLink } from 'lucide-react'
import type { NavItem } from '@/utilities/resolveNavUrl'
import { resolveNavItemUrl, localizeHref } from '@/utilities/resolveNavUrl'

function normalizePath(p: string): string {
  return p.replace(/^\/(sk|en)(?=\/|$)/, '').replace(/\/$/, '') || '/'
}

interface ChildPagesProps {
  items: NavItem[]
  locale: string
}

export const ChildPages: React.FC<ChildPagesProps> = ({ items, locale }) => {
  const currentPath = normalizePath(usePathname() || '/')

  if (!items || items.length === 0) return null

  return (
    <div className="flex flex-col gap-nav-item-gap">
      {items.map((child) => {
        const href = resolveNavItemUrl(child, locale)
        if (!href) return null

        const isExternal = child.type === 'custom' && child.newTab
        const localizedHref =
          child.type === 'reference' || child.type === 'archive' ? localizeHref(href, locale) : href
        const Icon = isExternal ? ExternalLink : ArrowRight
        const isActive = !isExternal && normalizePath(localizedHref) === currentPath

        return (
          <Link
            key={child.id || child.label}
            href={localizedHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-current={isActive ? 'page' : undefined}
            className="group flex min-h-element-sm items-center justify-between gap-sp border-l-bw-thick border-primary bg-secondary px-px py-py-sm text-block-base text-foreground no-underline transition-colors hover:bg-border aria-[current=page]:bg-foreground aria-[current=page]:text-background"
          >
            <span className="min-w-0 break-words font-medium">{child.label}</span>
            <Icon className="size-icon-sm shrink-0 transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
        )
      })}
    </div>
  )
}
