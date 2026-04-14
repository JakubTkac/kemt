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
      {/* Icon area */}
      {icon && (
        <div className="relative flex min-h-24 w-20 shrink-0 items-center justify-center bg-dark sm:w-24">
          <Icon name={icon} className="h-7 w-7 text-white" />
          <div className="absolute bottom-0 left-0 h-1 w-full bg-primary" />
        </div>
      )}

      {/* Text area */}
      <div className="flex w-full items-center bg-secondary px-px-xs py-py-sm">
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
