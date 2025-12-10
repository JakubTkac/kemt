'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { X, Plus, Minus, ArrowRight } from 'lucide-react'
import type { Header } from '@/payload-types'

interface MenuProps {
  data: Header
  isOpen: boolean
  onClose: () => void
}

export const Menu: React.FC<MenuProps> = ({ data, isOpen, onClose }) => {
  const [expandedItems, setExpandedItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    )
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 z-[60]" onClick={onClose} />

      {/* Menu Panel - starts below header */}
      <div className="fixed top-16 right-0 bottom-0 w-full md:w-[450px] bg-[#E4A800] z-[60] overflow-y-auto">
        {/* Menu Items */}
        <nav className="p-6">
          {data?.navItems?.map((item, index) => (
            <div key={index} className="border-b border-black/20">
              {item.type === 'link' ? (
                // Direct link with arrow
                <Link
                  href={item.url || '#'}
                  className="group flex items-center justify-between w-full py-4 text-black transition-all duration-200 hover:bg-white hover:scale-[0.98] px-3 -mx-3 rounded"
                  onClick={onClose}
                >
                  <span className="font-medium">{item.label}</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              ) : (
                // Expandable menu
                <>
                  <button
                    onClick={() => toggleItem(index)}
                    className="flex items-center justify-between w-full py-4 text-black transition-all duration-200 hover:bg-white hover:scale-[0.98] px-3 -mx-3 rounded"
                  >
                    <span className="font-medium">{item.label}</span>
                    {expandedItems.includes(index) ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </button>

                  {/* Submenu */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      expandedItems.includes(index)
                        ? 'max-h-[1000px] opacity-100'
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    {item.children && (
                      <div className="pb-4 pl-4">
                        {item.children.map((child, childIndex) => (
                          <div key={childIndex}>
                            {child.type === 'link' ? (
                              <Link
                                href={child.url || '#'}
                                className="block py-2 text-black/80 hover:text-black transition-all duration-200 border-b border-transparent hover:border-black"
                                onClick={onClose}
                              >
                                {child.label}
                              </Link>
                            ) : (
                              // Section with links
                              <div className="py-2">
                                <span className="font-medium text-black">{child.label}</span>
                                <div className="pl-4 mt-1">
                                  {child.links?.map((link, linkIndex) => (
                                    <Link
                                      key={linkIndex}
                                      href={link.url || '#'}
                                      className="block py-1.5 text-black/70 hover:text-black transition-all duration-200 text-sm border-b border-transparent hover:border-black"
                                      onClick={onClose}
                                    >
                                      {link.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  )
}
