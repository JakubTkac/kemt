'use client'

import React, { useState, useCallback, useRef } from 'react'
import NextImage from 'next/image'
import type { HeroBlock, Media } from '@/payload-types'
import { ArrowLeft, ArrowRight, Play, Pause } from 'lucide-react'
import RichText from '@/components/RichText'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'
import { DotNav } from '@/components/DotNav'

interface HeroClientProps {
  block: HeroBlock
}

export const HeroClient: React.FC<HeroClientProps> = ({ block }) => {
  const { slides } = block
  const [current, setCurrent] = useState(0)
  const [videoPaused, setVideoPaused] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const total = slides?.length || 0

  const goTo = useCallback(
    (index: number) => {
      if (!total) return
      setCurrent((index + total) % total)
      setVideoPaused(false)
    },
    [total],
  )

  const prev = useCallback(() => goTo(current - 1), [current, goTo])
  const next = useCallback(() => goTo(current + 1), [current, goTo])

  const toggleVideo = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setVideoPaused(false)
    } else {
      videoRef.current.pause()
      setVideoPaused(true)
    }
  }

  if (!slides || total === 0) return null

  const slide = slides[current]
  const isVideo = slide.mediaType === 'video'
  const media = (isVideo ? slide.video : slide.image) as Media | undefined

  const renderMedia = () => {
    if (isVideo && media?.url) {
      return (
        <>
          <video
            ref={videoRef}
            src={media.url}
            className="h-full w-full object-cover"
            autoPlay={slide.videoAutoplay ?? true}
            muted
            loop
            playsInline
            aria-label={media.alt || 'Hero video'}
          />
          <button
            onClick={toggleVideo}
            className="absolute bottom-4 right-4 z-10 w-10 h-10 bg-primary-foreground/60 text-surface rounded-full flex items-center justify-center hover:bg-primary-foreground/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2"
            aria-label={videoPaused ? 'Play video' : 'Pause video'}
          >
            {videoPaused ? (
              <Play className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Pause className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </>
      )
    }

    if (media?.url) {
      return (
        <NextImage
          src={media.url}
          alt={media.alt || ''}
          fill
          className="object-cover"
          priority
          sizes="(min-width: 1280px) 50vw, 100vw"
          fetchPriority="high"
        />
      )
    }

    return null
  }

  const renderArrows = () => {
    if (total <= 1) return null
    return (
      <nav aria-label="Slide navigation" className="flex items-center gap-3">
        <button
          onClick={prev}
          className="w-10 h-10 border border-primary-foreground rounded flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          aria-label="Previous slide"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <span
          className="text-sm font-medium text-primary-foreground tabular-nums min-w-[3ch] text-center"
          aria-hidden="true"
        >
          {current + 1}/{total}
        </span>
        <button
          onClick={next}
          className="w-10 h-10 border border-primary-foreground rounded flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          aria-label="Next slide"
        >
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </nav>
    )
  }

  const slideProps = {
    role: 'group' as const,
    'aria-roledescription': 'slide',
    'aria-label': `Slide ${current + 1} of ${total}`,
  }

  return (
    <section className="bg-primary" aria-roledescription="carousel" aria-label="Hero banner">
      <VisuallyHidden.Root aria-live="polite" aria-atomic="true">
        Slide {current + 1} of {total}
      </VisuallyHidden.Root>

      {/* ─── Desktop (xl+): two columns inside container ─── */}
      <div className="hidden xl:block" {...slideProps}>
        <div className="container mx-auto px-4 flex h-[32rem]">
          {/* Left — text */}
          <div className="w-1/2 flex flex-col justify-between py-16 pr-12">
            <div className="flex-1">
              {slide.content && (
                <RichText
                  data={slide.content}
                  enableGutter={false}
                  enableProse={false}
                  className="text-primary-foreground [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_p]:text-base [&_p]:text-primary-foreground/80 [&_a]:text-primary-foreground [&_a]:underline"
                />
              )}
            </div>
            <div className="pt-8">{renderArrows()}</div>
          </div>

          {/* Right — media, contained in column */}
          <div className="relative w-1/2 overflow-hidden">{renderMedia()}</div>
        </div>
      </div>

      {/* ─── Tablet (md to xl): stacked inside container ─── */}
      <div className="hidden md:block xl:hidden" {...slideProps}>
        <div className="container mx-auto px-4">
          {/* Media — contained width, fixed aspect */}
          <div className="relative aspect-[2/1] overflow-hidden">{renderMedia()}</div>

          {/* Content */}
          <div className="py-10">
            {slide.content && (
              <RichText
                data={slide.content}
                enableGutter={false}
                enableProse={false}
                className="text-primary-foreground [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_p]:text-base [&_p]:text-primary-foreground/80 [&_a]:text-primary-foreground [&_a]:underline"
              />
            )}
            <div className="mt-8">{renderArrows()}</div>
          </div>
        </div>
      </div>

      {/* ─── Mobile (below md): stacked, dot nav ─── */}
      <div className="md:hidden" {...slideProps}>
        {/* Media — full width on mobile */}
        <div className="relative aspect-[16/9] overflow-hidden">{renderMedia()}</div>

        <div className="px-4 py-6">
          <DotNav
            total={total}
            active={current}
            onSelect={goTo}
            variant="inverted"
            ariaLabel="Slide navigation"
            className="pb-4"
          />

          {slide.content && (
            <RichText
              data={slide.content}
              enableGutter={false}
              enableProse={false}
              className="text-primary-foreground [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mb-3 [&_p]:text-sm [&_p]:text-primary-foreground/80 [&_a]:text-primary-foreground [&_a]:underline"
            />
          )}
        </div>
      </div>
    </section>
  )
}
