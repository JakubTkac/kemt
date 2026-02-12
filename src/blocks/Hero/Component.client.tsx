'use client'

import React, { useState, useCallback, useRef } from 'react'
import Image from 'next/image'
import type { HeroBlock, Media } from '@/payload-types'
import { ArrowLeft, ArrowRight, Play, Pause } from 'lucide-react'
import RichText from '@/components/RichText'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'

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

  return (
    <section
      className="bg-primary relative overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Hero banner"
    >
      {/* Live region announces slide changes to screen readers */}
      <VisuallyHidden.Root aria-live="polite" aria-atomic="true">
        Slide {current + 1} of {total}
      </VisuallyHidden.Root>

      <div className="container mx-auto px-4">
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 min-h-[28rem] lg:min-h-[32rem]"
          role="group"
          aria-roledescription="slide"
          aria-label={`Slide ${current + 1} of ${total}`}
        >
          {/* Content — left */}
          <div className="flex flex-col py-12 lg:py-16 lg:pr-12">
            <div className="flex-1">
              {slide.content && (
                <RichText
                  data={slide.content}
                  enableGutter={false}
                  enableProse={false}
                  className="text-primary-foreground [&_h1]:text-3xl [&_h1]:lg:text-4xl [&_h1]:font-bold [&_h1]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_p]:text-base [&_p]:text-primary-foreground/80 [&_a]:text-primary-foreground [&_a]:underline"
                />
              )}
            </div>

            {total > 1 && (
              <nav aria-label="Slide navigation" className="flex items-center gap-3 mt-auto pt-8">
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
            )}
          </div>

          {/* Media — right */}
          <div className="relative min-h-[16rem] lg:min-h-0">
            {isVideo && media?.url ? (
              <div className="relative w-full h-full">
                <video
                  ref={videoRef}
                  src={media.url}
                  className="absolute inset-0 w-full h-full object-cover rounded-lg lg:rounded-none lg:rounded-l-lg"
                  autoPlay={slide.videoAutoplay ?? true}
                  muted
                  loop
                  playsInline
                  aria-label={media.alt || 'Hero video'}
                />
                <button
                  onClick={toggleVideo}
                  className="absolute bottom-4 right-4 w-10 h-10 bg-primary-foreground/60 text-surface rounded-full flex items-center justify-center hover:bg-primary-foreground/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2"
                  aria-label={videoPaused ? 'Play video' : 'Pause video'}
                >
                  {videoPaused ? (
                    <Play className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Pause className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            ) : media?.url ? (
              <div className="relative w-full h-full">
                <Image
                  src={media.url}
                  alt={media.alt || ''}
                  fill
                  className="object-cover rounded-lg lg:rounded-none lg:rounded-l-lg"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={current === 0}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
