'use client'

import React, { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import type { GalleryBlock, Media } from '@/payload-types'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { getMediaUrl } from '@/utilities/getMediaUrl'

type Props = GalleryBlock & { className?: string }

export const GalleryBlockComponent: React.FC<Props> = ({ images, visibleRows = 1, className }) => {
  const t = useUiTranslations()
  const [expanded, setExpanded] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (!images || images.length === 0) return null

  const imagesPerRow = 3
  const rows = visibleRows ?? 1
  const visibleCount = expanded ? images.length : rows * imagesPerRow
  const visibleImages = images.slice(0, visibleCount)
  const hasMore = images.length > rows * imagesPerRow

  // All valid media items for lightbox navigation
  const allMedia = images
    .map((item) => item.image as Media | undefined)
    .filter((m): m is Media => !!m?.url)

  return (
    <div className={`container mx-auto px-4 ${className || ''}`}>
      <div className="flex flex-col gap-7">
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0">
          {visibleImages.map((item, index) => {
            const media = item.image as Media | undefined
            if (!media?.url) return null

            // Find this media's index in allMedia for lightbox
            const mediaIndex = allMedia.findIndex((m) => m.id === media.id)

            return (
              <button
                key={item.id || index}
                type="button"
                aria-label={media.alt || `Image ${index + 1}`}
                className="relative aspect-square cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                onClick={() => setLightboxIndex(mediaIndex >= 0 ? mediaIndex : index)}
              >
                <Image
                  src={getMediaUrl(media.sizes?.medium?.url || media.url, media.updatedAt)}
                  alt={media.alt || ''}
                  fill
                  className="object-cover transition-opacity group-hover:opacity-90"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                />
              </button>
            )
          })}
        </div>

        {hasMore && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="border border-foreground bg-transparent px-5 py-3 text-base text-foreground cursor-pointer transition-colors hover:bg-secondary"
            >
              {expanded ? (t.galleryShowLess || 'Zobraziť menej') : (t.galleryShowMore || 'Zobraziť viac')}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={allMedia}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  )
}

// ─── Lightbox ───

interface LightboxProps {
  images: Media[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

const Lightbox: React.FC<LightboxProps> = ({ images, index, onClose, onNavigate }) => {
  const current = images[index]

  const handlePrev = useCallback(() => {
    onNavigate(index > 0 ? index - 1 : images.length - 1)
  }, [index, images.length, onNavigate])

  const handleNext = useCallback(() => {
    onNavigate(index < images.length - 1 ? index + 1 : 0)
  }, [index, images.length, onNavigate])

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose, handlePrev, handleNext])

  if (!current?.url) return null

  // Use the largest available size for lightbox
  const src = getMediaUrl(
    current.sizes?.xlarge?.url || current.sizes?.large?.url || current.url,
    current.updatedAt,
  )

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90"
      onClick={onClose}
      role="dialog"
      aria-label="Image lightbox"
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center text-white/80 hover:text-white text-3xl transition-colors"
        aria-label="Close"
      >
        &times;
      </button>

      {/* Previous */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); handlePrev() }}
          className="absolute left-4 z-10 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white text-4xl transition-colors"
          aria-label="Previous image"
        >
          &#8249;
        </button>
      )}

      {/* Image — object-contain so nothing is cropped */}
      <div
        className="relative max-w-[90vw] max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={src}
          alt={current.alt || ''}
          width={current.sizes?.xlarge?.width || current.width || 1200}
          height={current.sizes?.xlarge?.height || current.height || 800}
          className="max-w-full max-h-[85vh] w-auto h-auto object-contain"
          sizes="90vw"
          quality={90}
          priority
        />
        {/* Counter */}
        <div className="absolute bottom-0 left-0 right-0 text-center py-3 text-white/60 text-sm">
          {index + 1} / {images.length}
        </div>
      </div>

      {/* Next */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); handleNext() }}
          className="absolute right-4 z-10 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white text-4xl transition-colors"
          aria-label="Next image"
        >
          &#8250;
        </button>
      )}
    </div>
  )
}
