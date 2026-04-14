import React from 'react'
import type { ContainerBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

const bgPresets: Record<string, string> = {
  black: 'bg-foreground',
  darkGray: 'bg-muted-foreground',
  gold: 'bg-primary',
  lightGold: 'bg-primary/20',
  lightGray: 'bg-secondary',
  white: 'bg-surface',
}

const paddingPresets: Record<string, string> = {
  none: 'py-0 px-0',
  small: 'py-py-sm px-2 sm:px-px-sm',
  default: 'py-py-md px-px-sm',
  medium: 'py-8 px-px-sm sm:px-px-lg lg:px-14',
  large: 'py-section px-px sm:px-px-lg lg:px-14 xl:px-20',
  xl: 'py-section px-px-md sm:px-px-xl lg:px-16 xl:px-20',
}

export const ContainerBlockComponent: React.FC<ContainerBlock> = ({
  backgroundColor,
  customBackgroundColor,
  padding = 'default',
  content,
}) => {
  const presetClass = backgroundColor && bgPresets[backgroundColor]
  const isCustom = backgroundColor === 'custom' && customBackgroundColor
  const paddingClass = paddingPresets[padding || 'default'] || paddingPresets.default

  return (
    <div
      className={cn(paddingClass, presetClass)}
      style={isCustom ? { backgroundColor: customBackgroundColor } : undefined}
    >
      <div className="container mx-auto px-px-sm">
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
