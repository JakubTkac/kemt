import type { StaticImageData } from 'next/image'

import { cn } from '@/utilities/ui'
import NextImage from 'next/image'
import React from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaUrl, getMediaAlt } from '@/utilities/getMediaUrl'

// Payload image sizes ordered by width — used to pick the best cropped source
const payloadSizeKeys = ['xlarge', 'large', 'medium', 'small'] as const

export const ImageMedia: React.FC<MediaProps> = (props) => {
  const {
    alt: altFromProps,
    fill,
    pictureClassName,
    imgClassName,
    priority,
    resource,
    size: sizeFromProps,
    src: srcFromProps,
    loading: loadingFromProps,
    style,
  } = props

  let width: number | undefined
  let height: number | undefined
  let alt = altFromProps
  let src: StaticImageData | string = srcFromProps || ''

  if (!src && resource && typeof resource === 'object') {
    const { alt: altFromResource, sizes: mediaSizes, url, width: fullWidth, height: fullHeight } =
      resource

    alt = getMediaAlt(resource)

    const cacheTag = resource.updatedAt

    // Use the largest available cropped size so editor crops are respected
    // next/image will then optimize & resize from this cropped source
    const bestSize = mediaSizes
      ? payloadSizeKeys.find((key) => mediaSizes[key]?.url) || null
      : null

    if (bestSize && mediaSizes?.[bestSize]) {
      src = getMediaUrl(mediaSizes[bestSize]!.url, cacheTag)
      width = mediaSizes[bestSize]!.width ?? fullWidth!
      height = mediaSizes[bestSize]!.height ?? fullHeight!
    } else {
      src = getMediaUrl(url, cacheTag)
      width = fullWidth!
      height = fullHeight!
    }
  }

  const loading = loadingFromProps || (!priority ? 'lazy' : undefined)

  const sizes = sizeFromProps || '100vw'

  return (
    <picture className={cn(pictureClassName)}>
      <NextImage
        alt={alt || ''}
        className={cn(imgClassName)}
        fill={fill}
        height={!fill ? height : undefined}
        priority={priority}
        quality={80}
        loading={loading}
        sizes={sizes}
        src={src}
        style={style}
        width={!fill ? width : undefined}
      />
    </picture>
  )
}
