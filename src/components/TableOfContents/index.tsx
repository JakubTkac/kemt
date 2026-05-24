'use client'

import React, { useEffect, useMemo, useState } from 'react'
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

const HEADING_BLOCKS = new Set([
  'section',
  'cta',
  'eventList',
  'statsBlock',
  'articleListing',
  'contactListing',
  'latestArticles',
])

export const TableOfContents: React.FC<TableOfContentsProps> = ({ blocks, ariaLabel }) => {
  const entries: TocEntry[] = useMemo(() => blocks.flatMap((block) => {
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
  }), [blocks])

  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (entries.length === 0) return
    const targets = entries
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el !== null)
    if (targets.length === 0) return

    let frame = 0
    const updateActive = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const threshold = Math.max(80, window.innerHeight * 0.25 - 30)
        let current = targets[0].id

        for (const target of targets) {
          if (target.getBoundingClientRect().top <= threshold) current = target.id
          else break
        }

        setActiveId(current)
      })
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    window.addEventListener('hashchange', updateActive)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
      window.removeEventListener('hashchange', updateActive)
    }
  }, [entries])

  if (entries.length === 0) return null

  return (
    <nav
      aria-label={ariaLabel || 'Table of contents'}
      className="flex w-full flex-col gap-toc-item-gap"
    >
      {entries.map((entry, index) => {
        const isActive = entry.id === activeId
        return (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            aria-current={isActive ? 'location' : undefined}
            className="flex w-full items-stretch text-foreground no-underline transition-colors group"
          >
            <span className="flex w-element-xs shrink-0 items-center justify-center bg-primary text-block-sm font-bold text-primary-foreground">
              {index + 1}
            </span>
            <span
              className={`flex min-w-0 flex-1 items-center break-words px-px py-py-sm text-block-base transition-colors ${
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
