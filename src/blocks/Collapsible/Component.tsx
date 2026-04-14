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
        className="flex w-full items-center justify-between bg-primary/15 px-px py-py text-block-base font-medium text-foreground cursor-pointer transition-colors hover:bg-primary/25"
        aria-expanded={open}
      >
        <span className="flex items-center gap-sp-xs text-left min-w-0">
          {media?.url && (
            <span className="shrink-0 w-8 h-8 relative">
              <NextImage
                src={media.url}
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
          <ChevronUp className="w-5 h-5 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 shrink-0" />
        )}
      </button>
      {open && content && (
        <div className="bg-secondary px-px-lg py-py-lg">
          <RichText data={content} enableGutter={false} enableProse={false} />
        </div>
      )}
    </div>
  )
}
