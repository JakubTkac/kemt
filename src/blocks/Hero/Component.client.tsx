'use client'

import React, { useState, useCallback, useRef, useEffect } from 'react'
import NextImage from 'next/image'
import type { HeroBlock, Media } from '@/payload-types'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'
import RichText from '@/components/RichText'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'
import { DotNav } from '@/components/DotNav'
import { getMediaAlt, getMediaUrl } from '@/utilities/getMediaUrl'
import { getBlockVariant } from '@/utilities/blockStyles'
import { useUiTranslations } from '@/providers/UiTranslationContext'

const paddings = {
  none: '',
  sm: 'px-px-md py-py-md',
  default: 'px-section py-section',
  lg: 'px-section-lg py-section-lg',
}

// Padding applied INSIDE the media column so the image/video has visible
// breathing room around it regardless of the outer container padding.
// `fill`-positioned images would ignore parent padding, so we apply it to
// a wrapper around the image and let the inner positioned box shrink.
const mediaPaddings = {
  none: '',
  sm: 'p-sp-sm md:p-sp-md',
  default: 'p-sp-md md:p-sp-lg',
  lg: 'p-sp-lg md:p-sp-xl',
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
  const { slides, style = 'primary', width = 'full', padding = 'none', height = 'default', autoCycle, autoCycleInterval } = block
  const [current, setCurrent] = useState(0)
  const [videoPaused, setVideoPaused] = useState(false)
  const [allowVideoAutoplay, setAllowVideoAutoplay] = useState(false)
  const [showVideo, setShowVideo] = useState(false)
  const [cyclePaused, setCyclePaused] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const total = slides?.length || 0
  const t = useUiTranslations()

  const v = getBlockVariant(style)
  const pad = paddings[padding as keyof typeof paddings] ?? paddings.none
  const mediaPad = mediaPaddings[padding as keyof typeof mediaPaddings] ?? mediaPaddings.none
  const h = heights[height as keyof typeof heights] || heights.default

  const goTo = useCallback(
    (index: number) => {
      if (!total) return
      setCurrent((index + total) % total)
      setVideoPaused(false)
    },
    [total],
  )

  const prev = useCallback(() => { goTo(current - 1); setCyclePaused(true) }, [current, goTo])
  const next = useCallback(() => { goTo(current + 1); setCyclePaused(true) }, [current, goTo])

  useEffect(() => {
    if (!autoCycle || total <= 1 || cyclePaused) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return
    const ms = (autoCycleInterval || 6) * 1000
    const timer = setInterval(() => setCurrent((c) => (c + 1) % total), ms)
    const node = sectionRef.current
    const pause = () => setCyclePaused(true)
    node?.addEventListener('mouseenter', pause)
    node?.addEventListener('focusin', pause)
    return () => {
      clearInterval(timer)
      node?.removeEventListener('mouseenter', pause)
      node?.removeEventListener('focusin', pause)
    }
  }, [autoCycle, autoCycleInterval, total, cyclePaused])

  useEffect(() => {
    const currentSlide = slides?.[current]
    const currentIsVideo = currentSlide?.mediaType === 'video'
    if (!currentIsVideo) {
      setAllowVideoAutoplay(false)
      setShowVideo(false)
      return
    }
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktopViewport =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1280px)').matches
    const saveData =
      typeof navigator !== 'undefined' &&
      'connection' in navigator &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)
    const canAutoplay = desktopViewport && !reducedMotion && !saveData
    setAllowVideoAutoplay(canAutoplay)
    setShowVideo(canAutoplay && (currentSlide?.videoAutoplay ?? true))
    setVideoPaused(false)
  }, [current, slides])

  useEffect(() => {
    const currentSlide = slides?.[current]
    const currentIsVideo = currentSlide?.mediaType === 'video'

    if (!currentIsVideo) {
      setAllowVideoAutoplay(false)
      setShowVideo(false)
      return
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktopViewport =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1280px)').matches
    const saveData =
      typeof navigator !== 'undefined' &&
      'connection' in navigator &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)

    const canAutoplay = desktopViewport && !reducedMotion && !saveData
    setAllowVideoAutoplay(canAutoplay)
    setShowVideo(canAutoplay && ((currentSlide?.videoAutoplay ?? true)))
    setVideoPaused(false)
  }, [current, slides])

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
  const videoPoster = media?.thumbnailURL || media?.sizes?.large?.url || media?.sizes?.medium?.url || null
  const normalizedVideoPoster = videoPoster ? getMediaUrl(videoPoster, media?.updatedAt) : null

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
    <section ref={sectionRef} className={width === 'contained' ? 'container mx-auto px-px-sm' : ''} aria-roledescription="carousel" aria-label={t.heroBannerAriaLabel || 'Hero banner'}>
      <div className={v.card}>
        <VisuallyHidden.Root aria-live="polite" aria-atomic="true">
          Slide {current + 1} of {total}
        </VisuallyHidden.Root>

        <div {...slideProps}>
          <div className={`container mx-auto ${pad || 'px-px-sm'}`}>
            <div className={`xl:flex ${h}`}>
              {/* Text — full width on mobile/tablet, half on desktop.
                  `xl:py-16 xl:pr-12` is ALWAYS on: the vertical padding is
                  what keeps the heading away from the header and the
                  pagination away from the footer regardless of the admin's
                  `padding` option. mediaPad layers extra breathing room on
                  top when the admin picks sm/default/lg. */}
              <div className={`xl:w-1/2 xl:flex xl:flex-col xl:justify-between box-border xl:py-16 xl:pr-12 ${mediaPad}`}>
                {/* Mobile dot nav */}
                <div className="md:hidden pt-4">
                  <DotNav
                    total={total}
                    active={current}
                    onSelect={(i: number) => { goTo(i); setCyclePaused(true) }}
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

              {/* Media — rendered ONCE, responsive sizing via CSS.
                  Outer box sets the column size, inner padded wrapper creates
                  visible gold margin around the image/video. */}
              <div className="w-full aspect-[16/9] md:aspect-[2/1] xl:aspect-auto xl:w-1/2 order-first xl:order-last">
                <div className={`h-full w-full box-border ${mediaPad}`}>
                  <div className="relative h-full w-full overflow-hidden">
                    {isVideo && media?.url ? (
                      showVideo ? (
                        <>
                          <video
                            ref={videoRef}
                            src={getMediaUrl(media.url, media.updatedAt)}
                            className="h-full w-full object-cover"
                            autoPlay={allowVideoAutoplay || !videoPaused}
                            muted
                            loop
                            playsInline
                            preload={allowVideoAutoplay ? 'auto' : 'metadata'}
                            poster={normalizedVideoPoster ?? undefined}
                            aria-label={media.alt || 'Hero video'}
                          >
                            <track kind="captions" srcLang="sk" label="Slovenčina" default />
                          </video>
                          <button
                            type="button"
                            onClick={toggleVideo}
                            aria-pressed={videoPaused}
                            aria-label={
                              videoPaused
                                ? t.playVideoAriaLabel || 'Play video'
                                : t.pauseVideoAriaLabel || 'Pause video'
                            }
                            className="absolute inset-0 h-full w-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground"
                          />
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowVideo(true)}
                          className="absolute inset-0 flex h-full w-full items-center justify-center bg-dark/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground"
                          aria-label={t.playVideoAriaLabel || 'Play video'}
                        >
                          {normalizedVideoPoster ? (
                            <NextImage
                              src={normalizedVideoPoster}
                              alt={getMediaAlt(media)}
                              fill
                              className="object-cover"
                              priority
                              fetchPriority="high"
                              sizes="(min-width: 1280px) 50vw, 100vw"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-dark" aria-hidden="true" />
                          )}
                          <span className="relative z-10 flex items-center gap-2 rounded-full bg-black/65 px-4 py-2 text-sm font-medium text-white">
                            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                            {t.playVideoAriaLabel || 'Play video'}
                          </span>
                        </button>
                      )
                    ) : media?.url ? (
                      <NextImage
                        src={getMediaUrl(media.url, media.updatedAt)}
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
        </div>
      </div>
    </section>
  )
}
