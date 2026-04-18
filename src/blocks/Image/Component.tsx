import React from 'react'
import NextImage from 'next/image'
import type { ImageBlock as ImageBlockProps, Media as MediaType } from '@/payload-types'
import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'
import {
  ALIGNMENT_CLASSES,
  computeSizes,
  getModeStyles,
  type Fit,
  type SizeMode,
} from '@/utilities/imageSizing'

export const ImageBlockComponent: React.FC<ImageBlockProps> = ({
  image,
  sizeMode,
  maxWidth,
  width,
  height,
  aspectRatio,
  customRatio,
  widthPercent,
  fit,
  alignment,
}) => {
  if (!image || typeof image !== 'object') return null
  const media = image as MediaType
  if (!media.url) return null

  const mode = (sizeMode || 'original') as SizeMode
  const src = getMediaUrl(
    media.sizes?.xlarge?.url || media.sizes?.large?.url || media.url,
    media.updatedAt,
  )

  const styles = getModeStyles({
    mode,
    width,
    height,
    widthPercent,
    aspectRatio,
    customRatio,
    maxWidth,
    fit: fit as Fit | null | undefined,
    focalX: media.focalX,
    focalY: media.focalY,
  })

  const sizes = computeSizes({
    mode,
    width: mode === 'fixed' ? width : maxWidth,
    widthPercent,
  })

  const align = ALIGNMENT_CLASSES[alignment || 'center']

  // Natural dimensions for Next.js Image (intrinsic — actual display via CSS)
  const naturalW = media.width || 1200
  const naturalH = media.height || 800

  return (
    <div className={`${align} ${styles.wrapperClassName}`} style={styles.wrapperStyle}>
      <NextImage
        src={src}
        alt={getMediaAlt(media)}
        width={naturalW}
        height={naturalH}
        className={styles.imgClassName}
        style={styles.imgStyle}
        sizes={sizes}
        quality={80}
      />
    </div>
  )
}
