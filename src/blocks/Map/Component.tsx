import React from 'react'
import type { MapBlock as MapBlockProps } from '@/payload-types'
import { ALIGNMENT_CLASSES, getModeStyles, type SizeMode } from '@/utilities/imageSizing'

export const MapBlockComponent: React.FC<MapBlockProps> = ({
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
}) => {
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
  const embedSrc = `https://maps.google.com/maps?q=${query}&z=${z}&t=${t}&hl=sk&ie=UTF8&iwloc=B&output=embed`

  return (
    <div className="container mx-auto">
      <div
        className={`${align} ${styles.wrapperClassName}`}
        style={styles.wrapperStyle}
      >
        <iframe
          src={embedSrc}
          className="absolute inset-0 h-full w-full"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={markerLabel || placeQuery || 'Google Map'}
        />
      </div>
    </div>
  )
}
