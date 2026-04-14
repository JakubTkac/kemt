import React from 'react'
import NextImage from 'next/image'
import type { ImageTextBlock, Media } from '@/payload-types'
import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'
import RichText from '@/components/RichText'

export const ImageTextBlockComponent: React.FC<ImageTextBlock & { locale?: string }> = ({
  image,
  imagePosition = 'left',
  imageMinWidth = 25,
  imageWidth,
  imageHeight,
  content,
}) => {
  const media = image as Media | undefined
  if (!media?.url) return null

  const minW = Math.max(10, Math.min(80, imageMinWidth || 25))
  const src = getMediaUrl(media.sizes?.medium?.url || media.url, media.updatedAt)
  const hasFixed = imageWidth || imageHeight

  const imageEl = (
    <div className="relative shrink-0" style={{ minWidth: `${minW}%` }}>
      {hasFixed ? (
        <NextImage
          src={src}
          alt={getMediaAlt(media)}
          width={imageWidth || media.width || 600}
          height={imageHeight || media.height || 400}
          className="object-contain"
          sizes={`${imageWidth || 300}px`}
          style={{ width: imageWidth || 'auto', height: imageHeight || 'auto' }}
        />
      ) : (
        <NextImage
          src={src}
          alt={getMediaAlt(media)}
          width={media.sizes?.medium?.width || media.width || 600}
          height={media.sizes?.medium?.height || media.height || 400}
          className="h-auto w-full object-contain"
          sizes={`(max-width: 768px) 100vw, ${minW}vw`}
        />
      )}
    </div>
  )

  const textEl = (
    <div className="w-full min-w-0 flex-1">
      {content && <RichText data={content} enableGutter={false} enableProse={false} />}
    </div>
  )

  return (
    <div className={`flex flex-col gap-sp-md md:flex-row md:items-start md:gap-8 ${imagePosition === 'right' ? 'md:flex-row-reverse' : ''}`}>
      {imageEl}
      {textEl}
    </div>
  )
}
