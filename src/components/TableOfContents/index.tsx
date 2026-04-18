'use client'

import React, { useEffect, useState } from 'react'
import { toSlug } from '@/utilities/toSlug'
import type { Page } from '@/payload-types'

interface TocEntry {
  heading: string
  id: string
}

interface TableOfContentsProps {
  blocks: Page['layout']
  ariaLabel?: string
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ blocks, ariaLabel }) => {
  // Block types whose `heading` field marks a page section (goes into TOC).
  const HEADING_BLOCKS = new Set([
    'section',
    'cta',
    'eventList',
    'statsBlock',
    'articleListing',
    'contactListing',
    'latestArticles',
  ])

  const entries: TocEntry[] = blocks.flatMap((block) => {
    const b = block as typeof block & {
      heading?: string
      text?: string
      level?: string
    }
    if (HEADING_BLOCKS.has(block.blockType) && b.heading) {
      return [{ heading: b.heading, id: toSlug(b.heading) }]
    }
    if (block.blockType === 'heading' && b.text) {
      const level = b.level || 'h2'
      if (level === 'h1' || level === 'h2') {
        return [{ heading: b.text, id: toSlug(b.text) }]
      }
    }
    return []
  })

  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (entries.length === 0) return
    const targets = entries
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el !== null)
    if (targets.length === 0) return

    // Track which sections are currently in view; pick the topmost-visible one.
    const visible = new Map<string, number>()
    const observer = new IntersectionObserver(
      (records) => {
        for (const r of records) {
          if (r.isIntersecting) visible.set(r.target.id, r.boundingClientRect.top)
          else visible.delete(r.target.id)
        }
        if (visible.size === 0) return
        const topmost = Array.from(visible.entries()).sort((a, b) => a[1] - b[1])[0][0]
        setActiveId(topmost)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 1] },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [entries])

  if (entries.length === 0) return null

  return (
    <nav aria-label={ariaLabel || 'Table of contents'} className="flex flex-col gap-2 w-full">
      {entries.map((entry, index) => {
        const isActive = entry.id === activeId
        return (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            aria-current={isActive ? 'location' : undefined}
            className="flex w-full items-stretch text-foreground no-underline transition-colors group"
          >
            <span className="flex w-12 shrink-0 items-center justify-center bg-primary text-sm font-bold text-primary-foreground">
              {index + 1}
            </span>
            <span
              className={`flex min-w-0 flex-1 items-center break-words px-5 py-3 transition-colors ${
                isActive ? 'bg-border' : 'bg-secondary group-hover:bg-border'
              }`}
            >
              {entry.heading}
            </span>
          </a>
        )
      })}
    </nav>
  )
}
