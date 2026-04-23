'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { NavItem } from '@/utilities/resolveNavUrl'
import { resolveNavItemUrl, localizeHref } from '@/utilities/resolveNavUrl'

function normalizePath(p: string): string {
  return p.replace(/^\/(sk|en)(?=\/|$)/, '').replace(/\/$/, '') || '/'
}

const ArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
)

const ExternalLinkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
)

interface ChildPagesProps {
  items: NavItem[]
  locale: string
}

export const ChildPages: React.FC<ChildPagesProps> = ({ items, locale }) => {
  const currentPath = normalizePath(usePathname() || '/')

  if (!items || items.length === 0) return null

  return (
    <div className="flex flex-col gap-3">
      {items.map((child) => {
        const href = resolveNavItemUrl(child, locale)
        if (!href) return null

        const isExternal = child.type === 'custom' && child.newTab
        const localizedHref =
          child.type === 'reference' || child.type === 'archive' ? localizeHref(href, locale) : href
        const Icon = isExternal ? ExternalLinkIcon : ArrowIcon
        const isActive = !isExternal && normalizePath(localizedHref) === currentPath

        return (
          <Link
            key={child.id || child.label}
            href={localizedHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-current={isActive ? 'page' : undefined}
            className="group flex items-center justify-between border-l-4 border-primary bg-secondary px-5 py-4 text-foreground no-underline transition-colors hover:bg-border"
          >
            <h3 className="text-lg font-semibold">{child.label}</h3>
            <Icon className="size-5 shrink-0 transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
        )
      })}
    </div>
  )
}
