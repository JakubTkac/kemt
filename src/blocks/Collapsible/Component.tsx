'use client'

import React, { useId, useState } from 'react'
import NextImage from 'next/image'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { CollapsibleBlock, Media } from '@/payload-types'
import RichText from '@/components/RichText'
import { getBlockVariant } from '@/utilities/blockStyles'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { toSlug } from '@/utilities/toSlug'

type Props = CollapsibleBlock & { className?: string }

const headerStyles: Record<string, { bg: string; hover: string; text: string }> = {
  dark: { bg: 'bg-dark', hover: 'hover:bg-dark-deep', text: 'text-white' },
  primary: { bg: 'bg-primary', hover: 'hover:bg-primary/85', text: 'text-primary-foreground' },
  primaryLight: { bg: 'bg-primary/15', hover: 'hover:bg-primary/25', text: 'text-foreground' },
  secondary: { bg: 'bg-secondary', hover: 'hover:bg-secondary/70', text: 'text-foreground' },
  outline: {
    bg: 'bg-surface border border-secondary',
    hover: 'hover:bg-secondary/30',
    text: 'text-foreground',
  },
  outlinePrimary: {
    bg: 'bg-surface border border-primary',
    hover: 'hover:bg-primary/10',
    text: 'text-foreground',
  },
}

const bodyStyles: Record<string, string> = {
  dark: 'bg-dark/80 text-white',
  primary: 'bg-primary/15 text-foreground',
  primaryLight: 'bg-secondary text-foreground',
  secondary: 'bg-secondary/60 text-foreground',
  outline: 'bg-surface border border-t-0 border-secondary text-foreground',
  outlinePrimary: 'bg-surface border border-t-0 border-primary text-foreground',
}

export const CollapsibleBlockComponent: React.FC<Props> = ({
  title,
  image,
  content,
  style = 'primaryLight',
  className,
}) => {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const media = image as Media | undefined

  if (!title) return null

  const h = headerStyles[style as keyof typeof headerStyles] || headerStyles.primaryLight
  const b = bodyStyles[style as keyof typeof bodyStyles] || bodyStyles.primaryLight
  const v = getBlockVariant(style)

  return (
    <div id={toSlug(title)} className={className}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between px-px py-py text-block-base font-medium cursor-pointer transition-colors ${h.bg} ${h.text} ${h.hover}`}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <span className="flex items-center gap-sp-xs text-left min-w-0">
          {media?.url && (
            <span className="shrink-0 w-8 h-8 relative">
              <NextImage
                src={getMediaUrl(media.url, media.updatedAt)}
                alt={media.alt || title}
                width={32}
                height={32}
                className="object-contain"
                sizes="32px"
                style={{ width: 32, height: 32 }}
              />
            </span>
          )}
          <span>{title}</span>
        </span>
        {open ? (
          <ChevronUp className="w-5 h-5 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-5 h-5 shrink-0" aria-hidden="true" />
        )}
      </button>
      {open && content && (
        <div id={panelId} role="region" className={`px-px-lg py-py-lg ${b}`} style={v.linkStyle}>
          <RichText data={content} enableGutter={false} enableProse={false} />
        </div>
      )}
    </div>
  )
}
