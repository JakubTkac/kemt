import React from 'react'
import NextImage from 'next/image'
import type { ImageTextBlock, Media } from '@/payload-types'
import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'
import RichText from '@/components/RichText'
import { computeSizes, getModeStyles, type Fit, type SizeMode } from '@/utilities/imageSizing'

export const ImageTextBlockComponent: React.FC<ImageTextBlock & { locale?: string }> = ({
  image,
  imagePosition = 'left',
  imageMinWidth = 25,
  sizeMode,
  imageWidth,
  imageHeight,
  aspectRatio,
  customRatio,
  widthPercent,
  maxWidth,
  fit,
  content,
}) => {
  const media = image as Media | undefined
  if (!media?.url) return null

  const minW = Math.max(10, Math.min(80, imageMinWidth || 25))
  const src = getMediaUrl(media.sizes?.medium?.url || media.url, media.updatedAt)

  const mode = (sizeMode || 'original') as SizeMode

  // For ImageText, the block's `imageWidth`/`imageHeight` map to the unified sizing utility
  const styles = getModeStyles({
    mode,
    width: imageWidth,
    height: imageHeight,
    widthPercent,
    aspectRatio,
    customRatio,
    maxWidth,
    fit: fit as Fit | null | undefined,
    focalX: media.focalX,
    focalY: media.focalY,
  })

  // sizes prop: in ImageText the image lives inside a column whose min-width is `minW%`
  // In ratio/original modes that translates to ~minW vw. In fixed mode the explicit px wins.
  const sizesProp =
    mode === 'fixed' && imageWidth
      ? computeSizes({ mode, width: imageWidth })
      : `(max-width: 768px) 100vw, ${minW}vw`

  const naturalW = media.sizes?.medium?.width || media.width || 600
  const naturalH = media.sizes?.medium?.height || media.height || 400

  const imageEl = (
    <div className="relative shrink-0" style={{ minWidth: `${minW}%` }}>
      <div className={styles.wrapperClassName} style={styles.wrapperStyle}>
        <NextImage
          src={src}
          alt={getMediaAlt(media)}
          width={naturalW}
          height={naturalH}
          className={styles.imgClassName || 'h-auto w-full object-contain'}
          style={styles.imgStyle}
          sizes={sizesProp}
        />
      </div>
    </div>
  )

  const textEl = (
    <div className="w-full min-w-0 flex-1">
      {content && <RichText data={content} enableGutter={false} enableProse={false} />}
    </div>
  )

  return (
    <div
      className={`flex flex-col gap-sp-md md:flex-row md:items-start md:gap-8 ${
        imagePosition === 'right' ? 'md:flex-row-reverse' : ''
      }`}
    >
      {imageEl}
      {textEl}
    </div>
  )
}
