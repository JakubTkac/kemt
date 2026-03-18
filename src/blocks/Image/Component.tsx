import React from 'react'
import type { ImageBlock as ImageBlockProps } from '@/payload-types'
import { Media } from '@/components/Media'
import type { Media as MediaType } from '@/payload-types'

export const ImageBlockComponent: React.FC<ImageBlockProps> = ({ image }) => {
  if (!image || typeof image !== 'object') return null

  // RichText block nodes may have partial population — ensure url exists
  const media = image as MediaType
  if (!media.url && media.filename) {
    media.url = `/api/media/file/${media.filename}`
  }

  if (!media.url) return null

  return <Media resource={media} imgClassName="h-auto w-full object-contain" />
}
