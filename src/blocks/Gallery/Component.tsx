'use client'

import React, { useState, useCallback, useEffect, useRef } from 'react'
import Image from 'next/image'
import type { GalleryBlock, Media } from '@/payload-types'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'
import { getButtonVariant } from '@/utilities/blockStyles'

type Props = GalleryBlock & { className?: string }

const columnGridClass: Record<string, string> = {
  '2': 'grid-cols-1 sm:grid-cols-2',
  '3': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
  '4': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4',
  '5': 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5',
}

const columnSizes: Record<string, string> = {
  '2': '(max-width: 640px) 100vw, 50vw',
  '3': '(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw',
  '4': '(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw',
  '5': '(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw',
}

export const GalleryBlockComponent: React.FC<Props> = ({
  images,
  visibleRows = 1,
  displayMode = 'grid',
  columns: columnsProp,
  buttonStyle,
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
      <div className={`container mx-auto px-px-sm ${className || ''}`}>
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

  // Grid mode
  const columns = columnsProp || '3'
  const cols = Number(columns) || 3
  const rows = visibleRows ?? 1
  const visibleCount = expanded ? images.length : rows * cols
  const visibleImages = images.slice(0, visibleCount)
  const hasMore = images.length > rows * cols

  return (
    <div className={`container mx-auto px-px-sm ${className || ''}`}>
      <div className="flex flex-col gap-sp-md">
        <div className={`grid w-full gap-0 ${columnGridClass[columns] || columnGridClass['3']}`}>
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
                  alt={getMediaAlt(media)}
                  fill
                  className="object-cover transition-opacity group-hover:opacity-90"
                  sizes={columnSizes[columns] || columnSizes['3']}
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
              className={`px-px py-py-sm text-block-base cursor-pointer transition-colors ${getButtonVariant(buttonStyle)}`}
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
  const [, setCurrent] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const t = useUiTranslations()

  // Drag state
  const isDragging = useRef(false)
  const dragStartX = useRef(0)
  const dragScrollLeft = useRef(0)
  const hasDragged = useRef(false)

  const total = images.length
  // Show 3 copies for infinite illusion: [...images, ...images, ...images]
  const looped = total > 0 ? [...images, ...images, ...images] : []
  const offsetStart = total // start at the middle copy

  // Scroll to a specific index (in the middle copy)
  const scrollToIndex = useCallback(
    (idx: number, smooth = true) => {
      const el = scrollRef.current
      if (!el || !el.children[0]) return
      const child = el.children[idx] as HTMLElement
      if (!child) return
      const offset = child.offsetLeft - 40 // 40px left peek
      el.scrollTo({ left: Math.max(0, offset), behavior: smooth ? 'smooth' : 'instant' })
    },
    [],
  )

  // On mount, scroll to the middle copy (no animation)
  useEffect(() => {
    scrollToIndex(offsetStart, false)
  }, [offsetStart, scrollToIndex])

  // When scroll stops, silently reset to middle copy if we drifted into clone regions
  const handleScrollEnd = useCallback(() => {
    const el = scrollRef.current
    if (!el || total === 0 || isDragging.current) return
    // Figure out which child is closest to viewport left
    const children = Array.from(el.children) as HTMLElement[]
    let closestIdx = 0
    let closestDist = Infinity
    for (let i = 0; i < children.length; i++) {
      const dist = Math.abs(children[i].offsetLeft - 40 - el.scrollLeft)
      if (dist < closestDist) {
        closestDist = dist
        closestIdx = i
      }
    }
    // Map to real index
    const realIdx = closestIdx % total
    setCurrent(realIdx)
    // If we're in the first or last copy, jump to the middle copy silently
    if (closestIdx < total || closestIdx >= total * 2) {
      const targetIdx = total + realIdx
      scrollToIndex(targetIdx, false)
    }
  }, [total, scrollToIndex])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    let timer: ReturnType<typeof setTimeout>
    const onScroll = () => {
      clearTimeout(timer)
      timer = setTimeout(handleScrollEnd, 150)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      clearTimeout(timer)
    }
  }, [handleScrollEnd])

  const scroll = useCallback(
    (direction: 'left' | 'right') => {
      const el = scrollRef.current
      if (!el) return
      const firstChild = el.firstElementChild as HTMLElement | null
      const itemWidth = (firstChild?.offsetWidth || 300) + 8 // 8 = gap-2
      el.scrollBy({
        left: direction === 'left' ? -itemWidth : itemWidth,
        behavior: 'smooth',
      })
    },
    [],
  )

  // Drag handlers
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    const el = scrollRef.current
    if (!el) return
    isDragging.current = true
    hasDragged.current = false
    dragStartX.current = e.clientX
    dragScrollLeft.current = el.scrollLeft
    el.style.cursor = 'grabbing'
  }, [])

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return
    const el = scrollRef.current
    if (!el) return
    const dx = e.clientX - dragStartX.current
    if (Math.abs(dx) > 5) hasDragged.current = true
    el.scrollLeft = dragScrollLeft.current - dx
  }, [])

  const handlePointerUp = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    isDragging.current = false
    el.style.cursor = ''
    // Handle click (no drag) — open lightbox
    if (!hasDragged.current && clickTarget.current !== null) {
      onImageClick(clickTarget.current % total)
    }
    clickTarget.current = null
  }, [onImageClick, total])

  const clickTarget = useRef<number | null>(null)

  const handleImagePointerDown = useCallback((index: number) => {
    clickTarget.current = index
  }, [])

  // Keyboard nav on the carousel: arrow keys scroll left/right
  const handleCarouselKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        scroll('left')
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        scroll('right')
      }
    },
    [scroll],
  )

  if (total === 0) return null

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.imageGalleryAriaLabel || 'Image gallery'}
      onKeyDown={handleCarouselKeyDown}
    >
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden cursor-grab select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {looped.map((media, index) => {
          const realIdx = index % total
          const isClone = index < total || index >= total * 2
          return (
            <div
              key={`${media.id}-${index}`}
              role="button"
              tabIndex={isClone ? -1 : 0}
              aria-label={media.alt || `Image ${realIdx + 1} of ${total}`}
              aria-roledescription="slide"
              aria-hidden={isClone ? 'true' : undefined}
              className="relative aspect-[4/3] h-[220px] shrink-0 cursor-pointer sm:h-[280px] md:h-[320px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              onPointerDown={() => handleImagePointerDown(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onImageClick(realIdx)
                }
              }}
            >
              <Image
                src={getMediaUrl(media.sizes?.medium?.url || media.url, media.updatedAt)}
                alt={getMediaAlt(media)}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 80vw, (max-width: 768px) 50vw, 33vw"
                draggable={false}
              />
            </div>
          )
        })}
      </div>

      {/* Left arrow — always visible for infinite scroll */}
      <button
        type="button"
        onClick={() => scroll('left')}
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
        aria-label={t.previousImageAriaLabel || 'Previous image'}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Right arrow — always visible for infinite scroll */}
      <button
        type="button"
        onClick={() => scroll('right')}
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
        aria-label={t.nextImageAriaLabel || 'Next image'}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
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
  const t = useUiTranslations()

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
      aria-modal="true"
      aria-label={t.imageGalleryAriaLabel || 'Image lightbox'}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center text-white/80 hover:text-white text-block-xl transition-colors"
        aria-label={t.closeAriaLabel || 'Close'}
      >
        &times;
      </button>

      {/* Previous */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); handlePrev() }}
          className="absolute left-4 z-10 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white text-block-xl transition-colors"
          aria-label={t.previousImageAriaLabel || 'Previous image'}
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
          alt={getMediaAlt(current)}
          width={current.sizes?.xlarge?.width || current.width || 1200}
          height={current.sizes?.xlarge?.height || current.height || 800}
          className="max-w-full max-h-[85vh] w-auto h-auto object-contain"
          sizes="90vw"
          quality={90}
          priority
        />
        {/* Counter */}
        <div className="absolute bottom-0 left-0 right-0 text-center py-py-sm text-white/60 text-block-sm">
          {index + 1} / {images.length}
        </div>
      </div>

      {/* Next */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); handleNext() }}
          className="absolute right-4 z-10 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white text-block-xl transition-colors"
          aria-label={t.nextImageAriaLabel || 'Next image'}
        >
          &#8250;
        </button>
      )}
    </div>
  )
}
