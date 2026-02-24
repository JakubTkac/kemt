'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Plus, Minus } from 'lucide-react'
import type { Header, MainNavigation } from '@/payload-types'
import * as Accordion from '@radix-ui/react-accordion'
import * as Separator from '@radix-ui/react-separator'
import { type NavItem, resolveNavItemUrl, getNavChildren } from '@/utilities/resolveNavUrl'

interface MenuProps {
  data: Header
  navigation: MainNavigation
  isOpen: boolean
  onClose: () => void
}

export const Menu: React.FC<MenuProps> = ({ data, navigation, isOpen, onClose }) => {
  if (!isOpen) return null

  const items = (navigation?.items as NavItem[]) || []

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-overlay"
        style={{ zIndex: 'var(--z-overlay)' as string }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Panel */}
      <div
        id="main-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        className="fixed right-0 bottom-0 w-full md:w-[28rem] bg-primary overflow-y-auto"
        style={{
          top: 'var(--header-height)',
          zIndex: 'var(--z-menu-panel)' as string,
        }}
      >
        <nav aria-label="Site menu" className="p-6">
          <NavLevel items={items} onClose={onClose} level={1} />
        </nav>
      </div>
    </>
  )
}

function NavLevel({
  items,
  onClose,
  level,
}: {
  items: NavItem[]
  onClose: () => void
  level: number
}) {
  const paddingLeft = level > 1 ? 'pl-4' : ''

  return (
    <Accordion.Root type="multiple" className={`space-y-0 ${paddingLeft}`}>
      {items.map((item, index) => {
        const href = resolveNavItemUrl(item)
        const itemChildren = getNavChildren(item)
        const hasChildren = itemChildren.length > 0

        if (!hasChildren) {
          return (
            <div key={item.id || index}>
              {href ? (
                <Link
                  href={href}
                  className="group flex items-center justify-between w-full py-4 text-primary-foreground transition-all duration-200 hover:bg-surface/80 hover:scale-[0.98] px-3 -mx-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  onClick={onClose}
                  {...(item.type === 'custom' && item.newTab
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span className={level === 1 ? 'font-medium' : 'text-sm'}>{item.label}</span>
                  <ArrowRight
                    className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <span className="block py-4 text-primary-foreground/60 font-medium text-sm uppercase tracking-wide">
                  {item.label}
                </span>
              )}
              <Separator.Root decorative className="h-px bg-primary-foreground/20" />
            </div>
          )
        }

        return (
          <Accordion.Item key={item.id || index} value={`nav-${level}-${index}`}>
            <Accordion.Header asChild>
              <h3>
                <Accordion.Trigger className="group flex items-center justify-between w-full py-4 text-primary-foreground transition-all duration-200 hover:bg-surface/80 hover:scale-[0.98] px-3 -mx-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
                  <span className={level === 1 ? 'font-medium' : 'text-sm'}>{item.label}</span>
                  <Plus
                    className="w-5 h-5 group-data-[state=open]:hidden"
                    aria-hidden="true"
                  />
                  <Minus
                    className="w-5 h-5 hidden group-data-[state=open]:block"
                    aria-hidden="true"
                  />
                </Accordion.Trigger>
              </h3>
            </Accordion.Header>

            <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
              <div className="pb-4">
                {href && (
                  <Link
                    href={href}
                    className="block py-2 pl-4 text-primary-foreground/80 hover:text-primary-foreground text-sm transition-all duration-200 border-b border-transparent hover:border-primary-foreground rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>
                )}
                <NavLevel
                  items={itemChildren}
                  onClose={onClose}
                  level={level + 1}
                />
              </div>
            </Accordion.Content>

            <Separator.Root decorative className="h-px bg-primary-foreground/20" />
          </Accordion.Item>
        )
      })}
    </Accordion.Root>
  )
}
