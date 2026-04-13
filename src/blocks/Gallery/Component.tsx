'use client'

import React, { useState, useCallback, useEffect, useRef } from 'react'
import Image from 'next/image'
import type { GalleryBlock, Media } from '@/payload-types'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { getMediaUrl } from '@/utilities/getMediaUrl'

type Props = GalleryBlock & { className?: string }

export const GalleryBlockComponent: React.FC<Props> = ({
  images,
  visibleRows = 1,
  displayMode = 'grid',
  className,
}) => {
  const t = useUiTranslations()
  const [expanded, setExpanded] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (!images || images.length === 0) return null

  const allMedia = images
    .map((item) => item.image as Media | undefined)
    .filter((m): m is Media => !!m?.url)

  if (displayMode === 'carousel') {
    return (
      <div className={`container mx-auto px-4 ${className || ''}`}>
        <GalleryCarousel
          images={allMedia}
          onImageClick={(index) => setLightboxIndex(index)}
        />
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

  // Grid mode (existing behavior)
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

// ─── Carousel ───

interface CarouselProps {
  images: Media[]
  onImageClick: (index: number) => void
}

const GalleryCarousel: React.FC<CarouselProps> = ({ images, onImageClick }) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 1)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateScrollState()
    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState])

  const scroll = useCallback((direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const scrollAmount = el.clientWidth * 0.8
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }, [])

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-0 overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {images.map((media, index) => (
          <button
            key={media.id || index}
            type="button"
            aria-label={media.alt || `Image ${index + 1}`}
            className="relative aspect-square h-[200px] w-[200px] shrink-0 cursor-pointer sm:h-[250px] sm:w-[250px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
            style={{ scrollSnapAlign: 'start' }}
            onClick={() => onImageClick(index)}
          >
            <Image
              src={getMediaUrl(media.sizes?.medium?.url || media.url, media.updatedAt)}
              alt={media.alt || ''}
              fill
              className="object-cover"
              sizes="250px"
            />
          </button>
        ))}
      </div>

      {/* Left arrow */}
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/50 text-white transition-colors hover:bg-black/70"
          aria-label="Go to previous slide"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
            <path
              d="M15 6L9 12L15 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {/* Right arrow */}
      {canScrollRight && (
        <button
          type="button"
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/50 text-white transition-colors hover:bg-black/70"
          aria-label="Go to next slide"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
            <path
              d="M9 6L15 12L9 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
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

      {/* Image */}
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
