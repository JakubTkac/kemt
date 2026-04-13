import React from 'react'
import NextImage from 'next/image'
import type { ImageBlock as ImageBlockProps } from '@/payload-types'
import type { Media as MediaType } from '@/payload-types'
import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'

export const ImageBlockComponent: React.FC<ImageBlockProps> = ({ image, width, height }) => {
  if (!image || typeof image !== 'object') return null

  const media = image as MediaType
  if (!media.url) return null

  const src = getMediaUrl(
    media.sizes?.xlarge?.url || media.sizes?.large?.url || media.url,
    media.updatedAt,
  )

  // Use custom dimensions if provided, otherwise original
  const w = width || media.width || 1200
  const h = height || media.height || 800

  // Determine responsive sizes hint based on custom width
  const sizes = width ? `(max-width: ${width}px) 100vw, ${width}px` : '100vw'

  return (
    <div className="mx-auto" style={width ? { maxWidth: `${width}px` } : undefined}>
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
