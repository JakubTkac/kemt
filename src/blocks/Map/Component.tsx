'use client'

import React, { useEffect, useMemo, useState } from 'react'
import type { MapBlock as MapBlockProps } from '@/payload-types'
import { ALIGNMENT_CLASSES, getModeStyles, type SizeMode } from '@/utilities/imageSizing'
import { ExternalLink, MapPinned } from 'lucide-react'
import { useBlockTranslations } from '@/providers/BlockTranslationContext'

type Props = MapBlockProps & {
  locale?: string
}

export const MapBlockComponent: React.FC<Props> = ({
  latitude,
  longitude,
  zoom,
  mapType,
  markerLabel,
  placeQuery,
  sizeMode,
  width,
  height,
  aspectRatio,
  customRatio,
  widthPercent,
  alignment,
  locale: localeProp,
  deferLoad,
}) => {
  const [isDesktop, setIsDesktop] = useState(false)
  const [showInteractiveMap, setShowInteractiveMap] = useState(false)
  const locale = localeProp === 'en' ? 'en' : 'sk'
  const bt = useBlockTranslations()

  const lat = latitude || 48.7313
  const lng = longitude || 21.2453
  const z = zoom || 16
  const t = mapType === 'satellite' ? 'k' : 'm'
  const align = ALIGNMENT_CLASSES[alignment || 'center']

  const mode = (sizeMode || 'ratio') as SizeMode
  const styles = getModeStyles({
    mode,
    width,
    height,
    widthPercent,
    aspectRatio,
    customRatio,
  })

  const query = placeQuery ? encodeURIComponent(placeQuery) : `${lat},${lng}`
  const embedSrc = `https://maps.google.com/maps?q=${query}&z=${z}&t=${t}&hl=${locale}&ie=UTF8&iwloc=B&output=embed`
  const mapsHref = placeQuery
    ? `https://www.google.com/maps/search/?api=1&query=${query}`
    : `https://www.google.com/maps?q=${lat},${lng}`

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (deferLoad) return
    const mediaQuery = window.matchMedia('(min-width: 1280px)')
    const sync = () => {
      const desktop = mediaQuery.matches
      setIsDesktop(desktop)
      if (desktop) setShowInteractiveMap(true)
    }
    sync()
    mediaQuery.addEventListener('change', sync)
    return () => mediaQuery.removeEventListener('change', sync)
  }, [deferLoad])

  const mapTitle = bt.mapPlaceholderTitle || (locale === 'en' ? 'Map' : 'Mapa')
  const mapDescription = bt.mapDeferredDescription || (locale === 'en'
    ? 'We load the interactive map only on demand to keep the page fast.'
    : 'Interaktívnu mapu načítame až na vyžiadanie, aby sa stránka načítala rýchlejšie.')
  const mapLoadLabel = bt.mapLoadButtonLabel || (locale === 'en' ? 'Load map' : 'Načítať mapu')
  const mapExternalLabel = bt.mapOpenExternalLabel || (locale === 'en' ? 'Open in Google Maps' : 'Otvoriť v Google Maps')

  const title = markerLabel || placeQuery || mapTitle

  return (
    <div className="container mx-auto">
      <div
        ref={containerRef}
        className={`${align} ${styles.wrapperClassName}`}
        style={styles.wrapperStyle}
      >
        {showInteractiveMap ? (
          <iframe
            src={embedSrc}
            className="absolute inset-0 h-full w-full"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={title}
          />
        ) : isDesktop ? (
          <div aria-hidden="true" className="absolute inset-0 bg-secondary" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-secondary px-6 text-center">
            <MapPinned className="h-8 w-8 text-primary" aria-hidden="true" />
            <div className="space-y-2">
              <p className="text-base font-semibold text-foreground">{title}</p>
              <p className="text-sm text-muted-foreground">{mapDescription}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setShowInteractiveMap(true)}
                className="rounded bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-dark"
              >
                {mapLoadLabel}
              </button>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/70"
              >
                {mapExternalLabel}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
