import React from 'react'
import type { MapBlock as MapBlockProps } from '@/payload-types'

export const MapBlockComponent: React.FC<MapBlockProps> = ({
  latitude,
  longitude,
  zoom,
  height,
  mapType,
  markerLabel,
}) => {
  const lat = latitude || 48.7313
  const lng = longitude || 21.2453
  const z = zoom || 16
  const h = height || 450
  const t = mapType === 'satellite' ? 'k' : ''

  const embedSrc = `https://www.google.com/maps?q=${lat},${lng}&z=${z}&t=${t || 'm'}&output=embed`

  return (
    <div className="container mx-auto">
      <div
        className="w-full border border-border rounded-lg overflow-hidden"
        style={{ height: `${h}px` }}
      >
        <iframe
          src={embedSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={markerLabel || 'Google Map'}
        />
      </div>
    </div>
  )
}
