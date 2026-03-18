import React from 'react'
import type { ImageBlock as ImageBlockProps } from '@/payload-types'
import { Media } from '@/components/Media'
import type { Media as MediaType } from '@/payload-types'

export const ImageBlockComponent: React.FC<ImageBlockProps> = ({ image }) => {
  if (!image || typeof image !== 'object') return null

  const media = image as MediaType

  if (!media.url) return null

  return (
    <Media
      resource={media}
      imgClassName="h-auto max-w-full object-contain"
    />
  )
}
