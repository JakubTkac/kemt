import React from 'react'
import { toSlug } from '@/utilities/toSlug'

interface TocEntry {
  heading: string
  id: string
}

interface TableOfContentsProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blocks: { blockType: string; [key: string]: any }[]
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ blocks }) => {
  const entries: TocEntry[] = blocks
    .flatMap((block) => {
      // Section block — always has anchored h2
      if (block.blockType === 'section' && block.heading) {
        return [{ heading: block.heading as string, id: toSlug(block.heading as string) }]
      }
      // Heading block — only H1/H2 get anchors
      if (block.blockType === 'heading' && block.text) {
        const level = block.level as string || 'h2'
        if (level === 'h1' || level === 'h2') {
          return [{ heading: block.text as string, id: toSlug(block.text as string) }]
        }
      }
      // CTA block — has anchored h2
      if (block.blockType === 'cta' && block.heading) {
        return [{ heading: block.heading as string, id: toSlug(block.heading as string) }]
      }
      // Event List block — optional heading
      if (block.blockType === 'eventList' && block.heading) {
        return [{ heading: block.heading as string, id: toSlug(block.heading as string) }]
      }
      return []
    })

  if (entries.length === 0) return null

  return (
    <nav aria-label="Table of contents" className="flex flex-col gap-2 w-full">
      {entries.map((entry, index) => (
        <a
          key={entry.id}
          href={`#${entry.id}`}
          className="flex w-full items-stretch text-foreground no-underline transition-colors group"
        >
          <span className="flex w-12 shrink-0 items-center justify-center bg-primary text-sm font-bold text-primary-foreground">
            {index + 1}
          </span>
          <span className="flex flex-1 items-center px-5 py-3 bg-secondary group-hover:bg-border transition-colors">
            {entry.heading}
          </span>
        </a>
      ))}
    </nav>
  )
}
