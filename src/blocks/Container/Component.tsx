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
  small: 'py-3 px-2 sm:px-4',
  default: 'py-5 px-4',
  medium: 'py-8 px-4 sm:px-8 lg:px-14',
  large: 'py-10 px-4 sm:px-8 lg:px-14 xl:px-20',
  xl: 'py-12 px-6 sm:px-10 lg:px-16 xl:px-20',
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
      <div className="container mx-auto">
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
