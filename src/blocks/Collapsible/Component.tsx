'use client'

import React, { useState } from 'react'
import NextImage from 'next/image'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { CollapsibleBlock, Media } from '@/payload-types'
import RichText from '@/components/RichText'

type Props = CollapsibleBlock & { className?: string }

export const CollapsibleBlockComponent: React.FC<Props> = ({
  title,
  image,
  content,
  className,
}) => {
  const [open, setOpen] = useState(false)
  const media = image as Media | undefined

  if (!title) return null

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between bg-primary/15 px-5 py-4 text-base font-medium text-foreground cursor-pointer transition-colors hover:bg-primary/25"
        aria-expanded={open}
      >
        <span className="flex items-center gap-3">
          {media?.url && (
            <NextImage
              src={media.url}
              alt={media.alt || title}
              width={48}
              height={32}
              className="h-full w-full object-cover"
            />
          )}
          {title}
        </span>
        {open ? (
          <ChevronUp className="w-5 h-5 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 shrink-0" />
        )}
      </button>
      {open && content && (
        <div className="bg-secondary px-8 py-6">
          <RichText data={content} enableGutter={false} enableProse={false} />
        </div>
      )}
    </div>
  )
}
