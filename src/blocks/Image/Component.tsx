import React from 'react'
import NextImage from 'next/image'
import type { ImageBlock as ImageBlockProps } from '@/payload-types'
import type { Media as MediaType } from '@/payload-types'
import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'

const alignmentClasses: Record<string, string> = {
  left: 'mr-auto',
  center: 'mx-auto',
  right: 'ml-auto',
}

export const ImageBlockComponent: React.FC<ImageBlockProps> = ({ image, width, height, alignment }) => {
  if (!image || typeof image !== 'object') return null

  const media = image as MediaType
  if (!media.url) return null

  const src = getMediaUrl(
    media.sizes?.xlarge?.url || media.sizes?.large?.url || media.url,
    media.updatedAt,
  )

  const w = width || media.width || 1200
  const h = height || media.height || 800
  const sizes = width ? `(max-width: ${width}px) 100vw, ${width}px` : '100vw'
  const align = alignmentClasses[alignment || 'center']

  return (
    <div className={align} style={width ? { maxWidth: `${width}px` } : undefined}>
      <NextImage
        src={src}
        alt={getMediaAlt(media)}
        width={w}
        height={h}
        className="h-auto w-full"
        sizes={sizes}
        quality={80}
      />
    </div>
  )
}
