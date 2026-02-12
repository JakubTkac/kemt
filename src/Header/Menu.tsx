'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Plus, Minus } from 'lucide-react'
import type { Header } from '@/payload-types'
import * as Accordion from '@radix-ui/react-accordion'
import * as Separator from '@radix-ui/react-separator'

interface MenuProps {
  data: Header
  isOpen: boolean
  onClose: () => void
}

export const Menu: React.FC<MenuProps> = ({ data, isOpen, onClose }) => {
  if (!isOpen) return null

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
          <Accordion.Root type="multiple" className="space-y-0">
            {data?.navItems?.map((item, index) => {
              if (item.type === 'link') {
                return (
                  <div key={index}>
                    <Link
                      href={item.url || '#'}
                      className="group flex items-center justify-between w-full py-4 text-primary-foreground transition-all duration-200 hover:bg-surface/80 hover:scale-[0.98] px-3 -mx-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                      onClick={onClose}
                    >
                      <span className="font-medium">{item.label}</span>
                      <ArrowRight
                        className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <Separator.Root decorative className="h-px bg-primary-foreground/20" />
                  </div>
                )
              }

              return (
                <Accordion.Item key={index} value={`item-${index}`}>
                  <Accordion.Header asChild>
                    <h3>
                      <Accordion.Trigger className="group flex items-center justify-between w-full py-4 text-primary-foreground transition-all duration-200 hover:bg-surface/80 hover:scale-[0.98] px-3 -mx-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
                        <span className="font-medium">{item.label}</span>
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
                    {item.children && (
                      <ul role="list" className="pb-4 pl-4">
                        {item.children.map((child, childIndex) => (
                          <li key={childIndex}>
                            {child.type === 'link' ? (
                              <Link
                                href={child.url || '#'}
                                className="block py-2 text-primary-foreground/80 hover:text-primary-foreground transition-all duration-200 border-b border-transparent hover:border-primary-foreground rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                                onClick={onClose}
                              >
                                {child.label}
                              </Link>
                            ) : (
                              <div className="py-2" role="group" aria-label={child.label || ''}>
                                <span className="font-medium text-primary-foreground">
                                  {child.label}
                                </span>
                                <ul role="list" className="pl-4 mt-1">
                                  {child.links?.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                      <Link
                                        href={link.url || '#'}
                                        className="block py-1.5 text-primary-foreground/70 hover:text-primary-foreground transition-all duration-200 text-sm border-b border-transparent hover:border-primary-foreground rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                                        onClick={onClose}
                                      >
                                        {link.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Accordion.Content>

                  <Separator.Root decorative className="h-px bg-primary-foreground/20" />
                </Accordion.Item>
              )
            })}
          </Accordion.Root>
        </nav>
      </div>
    </>
  )
}
