import React from 'react'
import type { ImageBlock as ImageBlockProps } from '@/payload-types'
import { Media } from '@/components/Media'
import type { Media as MediaType } from '@/payload-types'

const sizeMap: Record<string, string> = {
  full: '100vw',
  large: '(max-width: 1400px) 100vw, 1400px',
  medium: '(max-width: 900px) 100vw, 900px',
  small: '(max-width: 600px) 100vw, 600px',
}

const maxWidthMap: Record<string, string> = {
  full: 'max-w-full',
  large: 'max-w-[1400px]',
  medium: 'max-w-[900px]',
  small: 'max-w-[600px]',
}

export const ImageBlockComponent: React.FC<ImageBlockProps> = ({ image, size, focalX, focalY }) => {
  if (!image || typeof image !== 'object') return null

  const media = image as MediaType

  if (!media.url) return null

  const displaySize = size || 'full'
  const x = focalX ?? (media.focalX as number | undefined) ?? 50
  const y = focalY ?? (media.focalY as number | undefined) ?? 50

  return (
    <div className={`${maxWidthMap[displaySize]} mx-auto`}>
      <Media
        resource={media}
        imgClassName="h-auto w-full"
        size={sizeMap[displaySize]}
        style={{ objectPosition: `${x}% ${y}%` }}
      />
    </div>
  )
}
