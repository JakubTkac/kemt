import React from 'react'
import NextImage from 'next/image'
import type { ImageTextBlock, Media } from '@/payload-types'
import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'
import RichText from '@/components/RichText'

const widthClasses: Record<string, { image: string; text: string }> = {
  '25': { image: 'md:w-1/4', text: 'md:w-3/4' },
  '33': { image: 'md:w-1/3', text: 'md:w-2/3' },
  '40': { image: 'md:w-2/5', text: 'md:w-3/5' },
  '50': { image: 'md:w-1/2', text: 'md:w-1/2' },
}

export const ImageTextBlockComponent: React.FC<ImageTextBlock & { locale?: string }> = ({
  image,
  imagePosition = 'left',
  imageWidth = '25',
  content,
}) => {
  const media = image as Media | undefined
  if (!media?.url) return null

  const classes = widthClasses[imageWidth || '25'] || widthClasses['25']
  const src = getMediaUrl(media.sizes?.medium?.url || media.url, media.updatedAt)

  const imageEl = (
    <div className={`relative w-full ${classes.image} shrink-0`}>
      <NextImage
        src={src}
        alt={getMediaAlt(media)}
        width={media.sizes?.medium?.width || media.width || 600}
        height={media.sizes?.medium?.height || media.height || 400}
        className="h-auto w-full object-contain"
        sizes={`(max-width: 768px) 100vw, ${imageWidth}vw`}
      />
    </div>
  )

  const textEl = (
    <div className={`w-full ${classes.text}`}>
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
