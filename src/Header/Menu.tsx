'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Plus, Minus } from 'lucide-react'
import type { Header, SideNavigation } from '@/payload-types'
import * as Accordion from '@radix-ui/react-accordion'
import { type NavItem, resolveNavItemUrl, getNavChildren } from '@/utilities/resolveNavUrl'
import { useUiTranslations } from '@/providers/UiTranslationContext'

function normalizePath(p: string): string {
  return p.replace(/^\/(sk|en)(?=\/|$)/, '').replace(/\/$/, '') || '/'
}

interface MenuProps {
  data: Header
  navigation: SideNavigation
  isOpen: boolean
  onClose: () => void
  locale: string
}

export const Menu: React.FC<MenuProps> = ({ navigation, isOpen, onClose, locale }) => {
  const rawPathname = usePathname() || '/'
  const currentPath = normalizePath(rawPathname)
  const ui = useUiTranslations()

  if (!isOpen) return null

  const items = (navigation?.items as NavItem[]) || []

  return (
    <>
      <div
        className="fixed inset-0 bg-black/80"
        style={{ zIndex: 'var(--z-overlay)' as string }}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        id="main-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label={ui.mainMenuAriaLabel || 'Main menu'}
        className="fixed right-0 bottom-0 w-full md:w-[28rem] bg-primary overflow-y-auto"
        style={{
          top: 'var(--header-height)',
          zIndex: 'var(--z-menu-panel)' as string,
        }}
      >
        <nav aria-label={ui.siteMenuAriaLabel || 'Site menu'} className="p-6">
          <NavLevel
            items={items}
            onClose={onClose}
            level={1}
            currentPath={currentPath}
            locale={locale}
          />
        </nav>
      </div>
    </>
  )
}

function NavLevel({
  items,
  onClose,
  level,
  currentPath,
  locale,
}: {
  items: NavItem[]
  onClose: () => void
  level: number
  currentPath: string
  locale: string
}) {
  if (level > 1) {
    return (
      <div className="flex flex-col gap-3 pl-4">
        {items.map((item, index) => (
          <NestedNavItem
            key={item.id || index}
            item={item}
            onClose={onClose}
            level={level}
            currentPath={currentPath}
            locale={locale}
          />
        ))}
      </div>
    )
  }

  return (
    <Accordion.Root type="multiple" className="space-y-0">
      {items.map((item, index) => {
        const href = resolveNavItemUrl(item, locale)
        const itemChildren = getNavChildren(item)
        const hasChildren = itemChildren.length > 0
        const isActive = href ? normalizePath(href) === currentPath : false

        if (!hasChildren) {
          return (
            <div key={item.id || index} className="border-b border-primary-foreground">
              {href ? (
                <Link
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className="group flex w-full items-center justify-between px-3 py-4 text-primary-foreground hover:bg-surface hover:text-surface-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  onClick={onClose}
                  {...(item.type === 'custom' && item.newTab
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span className="inline-block font-medium transition-transform duration-500 ease-out group-hover:translate-x-2">
                    {item.label}
                  </span>
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-500 ease-out group-hover:-translate-x-2"
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <span className="block py-4 text-primary-foreground/60 font-medium text-sm uppercase tracking-wide">
                  {item.label}
                </span>
              )}
            </div>
          )
        }

        return (
          <Accordion.Item
            key={item.id || index}
            value={`nav-${level}-${index}`}
            className="border-b border-primary-foreground"
          >
            <Accordion.Header asChild>
              <h3>
                <Accordion.Trigger className="group flex w-full items-center justify-between px-3 py-4 text-primary-foreground hover:bg-surface hover:text-surface-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary data-[state=open]:font-semibold">
                  <span className="inline-block transition-transform duration-500 ease-out group-hover:translate-x-2">
                    {item.label}
                  </span>
                  <Plus
                    className="h-5 w-5 transition-transform duration-500 ease-out group-hover:-translate-x-2 group-data-[state=open]:hidden"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <Minus
                    className="hidden h-5 w-5 transition-transform duration-500 ease-out group-hover:-translate-x-2 group-data-[state=open]:block"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                </Accordion.Trigger>
              </h3>
            </Accordion.Header>

            <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
              <div className="py-5">
                <NavLevel
                  items={itemChildren}
                  onClose={onClose}
                  level={level + 1}
                  currentPath={currentPath}
                  locale={locale}
                />
              </div>
            </Accordion.Content>
          </Accordion.Item>
        )
      })}
    </Accordion.Root>
  )
}

function NestedNavItem({
  item,
  onClose,
  level,
  currentPath,
  locale,
}: {
  item: NavItem
  onClose: () => void
  level: number
  currentPath: string
  locale: string
}) {
  const href = resolveNavItemUrl(item, locale)
  const children = getNavChildren(item)
  const isActive = href ? normalizePath(href) === currentPath : false

  return (
    <div>
      {href ? (
        <Link
          href={href}
          aria-current={isActive ? 'page' : undefined}
          className="block text-primary-foreground underline-offset-4 transition-colors duration-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          onClick={onClose}
          {...(item.type === 'custom' && item.newTab
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
        >
          {item.label}
        </Link>
      ) : (
        <span className="block font-medium text-primary-foreground">{item.label}</span>
      )}
      {children.length > 0 && (
        <div className={level < 4 ? 'mt-3 pl-4' : 'mt-3'}>
          <NavLevel
            items={children}
            onClose={onClose}
            level={level + 1}
            currentPath={currentPath}
            locale={locale}
          />
        </div>
      )}
    </div>
  )
}
