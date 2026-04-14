import React from 'react'
import type { MapBlock as MapBlockProps } from '@/payload-types'

const alignmentClasses: Record<string, string> = {
  left: 'mr-auto',
  center: 'mx-auto',
  right: 'ml-auto',
}

export const MapBlockComponent: React.FC<MapBlockProps> = ({
  latitude,
  longitude,
  zoom,
  height,
  mapType,
  markerLabel,
  placeQuery,
  width,
  alignment,
}) => {
  const lat = latitude || 48.7313
  const lng = longitude || 21.2453
  const z = zoom || 16
  const h = height || 450
  const t = mapType === 'satellite' ? 'k' : 'm'
  const align = alignmentClasses[alignment || 'center']

  const query = placeQuery
    ? encodeURIComponent(placeQuery)
    : `${lat},${lng}`

  const embedSrc = `https://maps.google.com/maps?q=${query}&z=${z}&t=${t}&hl=sk&ie=UTF8&iwloc=B&output=embed`

  return (
    <div className="container mx-auto">
      <div
        className={`w-full overflow-hidden ${align}`}
        style={{ height: `${h}px`, ...(width ? { maxWidth: `${width}px` } : {}) }}
      >
        <iframe
          src={embedSrc}
          width="100%"
          height="100%"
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
