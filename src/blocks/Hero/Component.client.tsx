'use client'

import React, { useState, useCallback, useRef } from 'react'
import NextImage from 'next/image'
import type { HeroBlock, Media } from '@/payload-types'
import { ArrowLeft, ArrowRight, Play, Pause } from 'lucide-react'
import RichText from '@/components/RichText'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'
import { DotNav } from '@/components/DotNav'
import { getMediaAlt } from '@/utilities/getMediaUrl'
import { getBlockVariant } from '@/utilities/blockStyles'
import { useUiTranslations } from '@/providers/UiTranslationContext'

const paddings = {
  none: '',
  sm: 'px-px-sm py-6',
  default: 'px-px-sm py-12',
  lg: 'px-px-lg py-20',
}

const heights = {
  compact: 'xl:h-[24rem]',
  default: 'xl:h-[32rem]',
  tall: 'xl:h-[40rem]',
}

interface HeroClientProps {
  block: HeroBlock
}

export const HeroClient: React.FC<HeroClientProps> = ({ block }) => {
  const { slides, style = 'primary', width = 'full', padding = 'none', height = 'default' } = block
  const [current, setCurrent] = useState(0)
  const [videoPaused, setVideoPaused] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const total = slides?.length || 0
  const t = useUiTranslations()

  const v = getBlockVariant(style)
  const pad = paddings[padding as keyof typeof paddings] ?? paddings.none
  const h = heights[height as keyof typeof heights] || heights.default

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

  const renderArrows = () => {
    if (total <= 1) return null
    return (
      <nav aria-label={t.slideNavigationAriaLabel || 'Slide navigation'} className="flex items-center gap-sp-xs">
        <button
          onClick={prev}
          className={`w-10 h-10 border rounded flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border-current ${v.text} hover:bg-current/10`}
          aria-label={t.previousSlideAriaLabel || 'Previous slide'}
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <span
          className={`text-sm font-medium tabular-nums min-w-[3ch] text-center ${v.text}`}
          aria-hidden="true"
        >
          {current + 1}/{total}
        </span>
        <button
          onClick={next}
          className={`w-10 h-10 border rounded flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border-current ${v.text} hover:bg-current/10`}
          aria-label={t.nextSlideAriaLabel || 'Next slide'}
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
    <section className={width === 'contained' ? 'container mx-auto px-px-sm' : ''} aria-roledescription="carousel" aria-label={t.heroBannerAriaLabel || 'Hero banner'}>
      <div className={v.card}>
        <VisuallyHidden.Root aria-live="polite" aria-atomic="true">
          Slide {current + 1} of {total}
        </VisuallyHidden.Root>

        <div {...slideProps}>
          <div className={`container mx-auto ${pad || 'px-px-sm'}`}>
            <div className={`xl:flex ${h}`}>
              {/* Text — full width on mobile/tablet, half on desktop */}
              <div className="xl:w-1/2 xl:flex xl:flex-col xl:justify-between xl:py-16 xl:pr-12">
                {/* Mobile dot nav */}
                <div className="md:hidden pt-4">
                  <DotNav
                    total={total}
                    active={current}
                    onSelect={goTo}
                    variant="inverted"
                    ariaLabel={t.slideNavigationAriaLabel || 'Slide navigation'}
                    className="pb-4"
                  />
                </div>

                <div className="xl:flex-1">
                  {slide.content && (
                    <RichText
                      data={slide.content}
                      enableGutter={false}
                      enableProse={false}
                      className={`${v.text} [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mb-3 [&_p]:text-sm [&_p]:opacity-80 [&_a]:underline md:[&_h1]:text-3xl md:[&_h2]:text-2xl md:[&_p]:text-base xl:[&_h1]:text-4xl`}
                    />
                  )}
                </div>

                {/* Arrow nav — tablet and desktop only */}
                <div className="hidden md:block pt-8 pb-6 xl:pb-0">
                  {renderArrows()}
                </div>
              </div>

              {/* Media — rendered ONCE, responsive sizing via CSS */}
              <div className="relative w-full aspect-[16/9] md:aspect-[2/1] xl:aspect-auto xl:w-1/2 overflow-hidden order-first xl:order-last">
                {isVideo && media?.url ? (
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
                    >
                      <track kind="captions" srcLang="sk" label="Slovenčina" default />
                    </video>
                    <button
                      onClick={toggleVideo}
                      className="absolute bottom-4 right-4 z-10 w-10 h-10 bg-primary-foreground/60 text-surface rounded-full flex items-center justify-center hover:bg-primary-foreground/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2"
                      aria-label={videoPaused ? t.playVideoAriaLabel || 'Play video' : t.pauseVideoAriaLabel || 'Pause video'}
                    >
                      {videoPaused ? (
                        <Play className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Pause className="w-5 h-5" aria-hidden="true" />
                      )}
                    </button>
                  </>
                ) : media?.url ? (
                  <NextImage
                    src={media.url}
                    alt={getMediaAlt(media)}
                    fill
                    className="object-cover"
                    priority
                    fetchPriority="high"
                    sizes="(min-width: 1280px) 50vw, 100vw"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
