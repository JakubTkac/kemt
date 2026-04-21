'use client'

import React, { useState, useCallback } from 'react'
import Image from 'next/image'
import type { StatsBlock as StatsBlockType, Media } from '@/payload-types'
import { getMediaAlt, getMediaUrl } from '@/utilities/getMediaUrl'
import { Icon } from '@/components/Icon'
import * as Separator from '@radix-ui/react-separator'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'
import { DotNav } from '@/components/DotNav'
import { getBlockVariant, type BlockVariant } from '@/utilities/blockStyles'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { useSwipe } from '@/utilities/useSwipe'
import { toSlug } from '@/utilities/toSlug'

interface StatsBlockClientProps {
  block: StatsBlockType
}

// Icon inside circle needs to contrast with the circle bg, not the section bg
const circleStyles: Record<string, { circle: string; icon: string }> = {
  none: { circle: 'bg-primary', icon: 'text-primary-foreground' },
  dark: { circle: 'bg-primary', icon: 'text-primary-foreground' },
  primary: { circle: 'bg-primary-foreground', icon: 'text-primary' },
  primaryLight: { circle: 'bg-primary', icon: 'text-primary-foreground' },
  secondary: { circle: 'bg-primary', icon: 'text-primary-foreground' },
  outline: { circle: 'bg-primary', icon: 'text-primary-foreground' },
  outlinePrimary: { circle: 'bg-primary', icon: 'text-primary-foreground' },
}

function StatItem({
  item,
  variant,
  circle,
}: {
  item: StatsBlockType['items'][number]
  variant: ReturnType<typeof getBlockVariant>
  circle: { circle: string; icon: string }
}) {
  const iconImage = item.iconImage as Media | undefined
  const iconName = item.icon || null
  const useIcon = item.iconType === 'icon' && iconName

  return (
    <div className="flex flex-col items-start gap-sp-sm">
      {/* Icon circle */}
      <div className={`w-element-sm h-element-sm rounded-full flex items-center justify-center flex-shrink-0 ${circle.circle}`}>
        {useIcon ? (
          <Icon name={iconName} className={`h-6 w-6 ${circle.icon}`} />
        ) : iconImage?.url ? (
          <Image
            src={getMediaUrl(iconImage.url, iconImage.updatedAt)}
            alt={getMediaAlt(iconImage)}
            width={28}
            height={28}
            sizes="28px"
            className="object-contain"
          />
        ) : null}
      </div>

      {/* Value */}
      <span className={`text-4xl lg:text-5xl font-bold leading-tight ${variant.title}`}>
        {item.value}
      </span>

      {/* Description */}
      <p className={`text-sm leading-snug ${variant.text} opacity-70`}>{item.description}</p>
    </div>
  )
}

export const StatsBlockClient: React.FC<StatsBlockClientProps> = ({ block }) => {
  const { heading, items, style, width, alignment, gap } = block ?? {}
  const [activeMobile, setActiveMobile] = useState(0)
  const v = getBlockVariant(style as BlockVariant)
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  const isContained = width === 'contained'
  const isOutline = style === 'outline' || style === 'outlinePrimary'
  const circle = circleStyles[style || 'secondary'] || circleStyles.secondary
  const ui = useUiTranslations()
  const total = items?.length || 0

  const swipePrev = useCallback(() => {
    if (total) setActiveMobile((c) => (c - 1 + total) % total)
  }, [total])
  const swipeNext = useCallback(() => {
    if (total) setActiveMobile((c) => (c + 1) % total)
  }, [total])
  const swipeHandlers = useSwipe({ onSwipeLeft: swipeNext, onSwipeRight: swipePrev })

  const alignmentClass =
    alignment === 'center' ? 'justify-center' :
    alignment === 'left' ? 'justify-start' :
    alignment === 'right' ? 'justify-end' :
    alignment === 'even' ? 'justify-evenly' :
    'justify-between'

  // Mobile carousel: 'idle' → 'sliding-out' → 'sliding-in' → 'idle'
  const [slidePhase, setSlidePhase] = useState<'idle' | 'out' | 'in'>('idle')
  const [slideDir, setSlideDir] = useState<'left' | 'right'>('left')

  const handleMobileSelect = useCallback(
    (index: number) => {
      if (index === activeMobile || slidePhase !== 'idle') return
      const direction = index > activeMobile ? 'left' : 'right'
      setSlideDir(direction)
      setSlidePhase('out')

      // After slide-out completes, swap item and start slide-in from opposite side
      setTimeout(() => {
        setActiveMobile(index)
        setSlidePhase('in')
        // After a frame, remove the in-position so it animates to center
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setSlidePhase('idle')
          })
        })
      }, 250)
    },
    [activeMobile, slidePhase],
  )

  const slideTransform =
    slidePhase === 'out'
      ? `translateX(${slideDir === 'left' ? '-100%' : '100%'})`
      : slidePhase === 'in'
        ? `translateX(${slideDir === 'left' ? '100%' : '-100%'})`
        : 'translateX(0)'

  const slideTransition = slidePhase === 'in' ? 'none' : 'transform 250ms ease-in-out'

  if (!items || items.length === 0) return null

  const innerContent = (
    <>
      {/* ─── Desktop (sm+): title left, stats right ─── */}
      <div className="hidden sm:flex py-section-lg items-start gap-sp-xl">
        <h2
          className={`text-2xl lg:text-3xl font-bold shrink-0 max-w-[280px] ${v.title}`}
        >
          {heading}
        </h2>

        <div className={`flex flex-1 flex-wrap items-start gap-${gap || 'sp-xl'} ${alignmentClass}`}>
          {items.map((item, i) => (
            <StatItem key={i} item={item} variant={v} circle={circle} />
          ))}
        </div>
      </div>

      {/* ─── Mobile (below sm): stacked with animated carousel ─── */}
      <div
        className="sm:hidden py-section"
        role="region"
        aria-roledescription="carousel"
        aria-label={heading || ui.statisticsAriaLabel || 'Statistics'}
        {...swipeHandlers}
      >
        <h2
          className={`text-2xl font-bold mb-8 ${v.title}`}
        >
          {heading}
        </h2>

        <VisuallyHidden.Root aria-live="polite" aria-atomic="true">
          Stat {activeMobile + 1} of {items.length}
        </VisuallyHidden.Root>

        <div
          className="overflow-hidden"
          role="group"
          aria-roledescription="slide"
          aria-label={`Stat ${activeMobile + 1} of ${items.length}`}
        >
          <div
            style={{
              transform: slideTransform,
              transition: slideTransition,
            }}
          >
            <StatItem item={items[activeMobile]} variant={v} circle={circle} />
          </div>
        </div>

        <DotNav
          total={items.length}
          active={activeMobile}
          onSelect={handleMobileSelect}
          ariaLabel={ui.statisticsAriaLabel || 'Stats navigation'}
          className="mt-6"
        />
      </div>
    </>
  )

  const sectionBg = isOutline ? v.bg : (bgOnly || 'bg-secondary')

  const sectionId = heading ? toSlug(heading) : undefined

  if (isContained) {
    return (
      <div className="container mx-auto px-px-sm">
        <section id={sectionId} className={`relative ${sectionBg}`} aria-label={heading || ui.statisticsAriaLabel || 'Statistics'}>
          <div className="px-px-sm">
            {innerContent}
          </div>
          <Separator.Root decorative className="h-1 bg-primary" />
        </section>
      </div>
    )
  }

  return (
    <section id={sectionId} className={`relative ${sectionBg}`} aria-label={heading || ui.statisticsAriaLabel || 'Statistics'}>
      <div className="container mx-auto px-px-sm">
        {innerContent}
      </div>
      <Separator.Root decorative className="h-1 bg-primary" />
    </section>
  )
}
