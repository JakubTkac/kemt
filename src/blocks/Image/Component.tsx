import React from 'react'
import type { ImageBlock as ImageBlockProps } from '@/payload-types'
import { Media } from '@/components/Media'

export const ImageBlockComponent: React.FC<ImageBlockProps> = ({ image }) => {
  if (!image || typeof image !== 'object') return null

  return <Media resource={image} imgClassName="h-auto w-full object-contain" />
}
