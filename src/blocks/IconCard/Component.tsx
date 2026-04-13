import React from 'react'
import NextImage from 'next/image'
import type { IconCardBlock, Media } from '@/payload-types'
import RichText from '@/components/RichText'

export const IconCardBlockComponent: React.FC<IconCardBlock & { locale?: string }> = ({
  icon,
  content,
}) => {
  const iconMedia = icon as Media | undefined

  return (
    <div className="flex h-full w-full items-center gap-0">
      {/* Icon square */}
      {iconMedia?.url && (
        <div className="relative flex min-h-20 min-w-20 shrink-0 items-center justify-center overflow-hidden bg-foreground after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary sm:min-h-24 sm:min-w-24">
          <NextImage
            src={iconMedia.url}
            alt={iconMedia.alt || ''}
            width={24}
            height={24}
            className="h-auto w-5 sm:w-6 object-contain brightness-0 invert"
          />
        </div>
      )}

      {/* Text area */}
      <div className="flex w-full flex-wrap bg-secondary p-3">
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
