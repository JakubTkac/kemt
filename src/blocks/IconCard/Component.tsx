import React from 'react'
import type { IconCardBlock } from '@/payload-types'
import { Icon } from '@/components/Icon'
import RichText from '@/components/RichText'

export const IconCardBlockComponent: React.FC<IconCardBlock & { locale?: string }> = ({
  icon,
  content,
}) => {
  return (
    <div className="flex h-full w-full items-stretch">
      {/* Icon square — dark bg, gold bottom border */}
      {icon && (
        <div className="relative flex w-20 shrink-0 items-center justify-center bg-foreground sm:w-24">
          <Icon name={icon} className="h-6 w-6 text-background sm:h-7 sm:w-7" />
          {/* Gold bottom border */}
          <div className="absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
        </div>
      )}

      {/* Text area — light bg, fills remaining space */}
      <div className="flex w-full items-center bg-secondary p-3">
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
