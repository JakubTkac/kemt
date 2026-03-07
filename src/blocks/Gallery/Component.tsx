'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import type { GalleryBlock, Media } from '@/payload-types'
import { useUiTranslations } from '@/providers/UiTranslationContext'

type Props = GalleryBlock & { className?: string }

export const GalleryBlockComponent: React.FC<Props> = ({ images, visibleRows = 1, className }) => {
  const t = useUiTranslations()
  const [expanded, setExpanded] = useState(false)

  if (!images || images.length === 0) return null

  const imagesPerRow = 3
  const rows = visibleRows ?? 1
  const visibleCount = expanded ? images.length : rows * imagesPerRow
  const visibleImages = images.slice(0, visibleCount)
  const hasMore = images.length > rows * imagesPerRow

  return (
    <div className={`container mx-auto px-4 ${className || ''}`}>
      <div className="flex flex-col gap-7">
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0">
          {visibleImages.map((item, index) => {
            const media = item.image as Media | undefined
            if (!media?.url) return null

            return (
              <div key={item.id || index} className="relative aspect-square">
                <Image
                  src={media.url}
                  alt={media.alt || ''}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                />
              </div>
            )
          })}
        </div>

        {hasMore && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="border border-foreground bg-transparent px-5 py-3 text-base text-[#111111] cursor-pointer transition-colors hover:bg-[#F3F3F3]"
            >
              {expanded ? (t.galleryShowLess || 'Zobraziť menej') : (t.galleryShowMore || 'Zobraziť viac')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
