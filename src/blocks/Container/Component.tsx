import React from 'react'
import type { ContainerBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'
import { getBlockVariant } from '@/utilities/blockStyles'

const paddings = {
  none: '',
  sm: 'py-py-xs px-px-xs md:py-py-sm md:px-px-sm',
  default: 'py-py-sm px-px-sm md:py-py-md md:px-px-md',
  lg: 'py-py-sm px-px-sm md:py-py-lg md:px-px-md lg:py-py-xl lg:px-px-lg',
}

const bgOverrides: Record<string, { className: string; textClass: string }> = {
  black: { className: 'bg-foreground', textClass: 'text-background' },
  darkGray: { className: 'bg-muted-foreground', textClass: 'text-background' },
  gold: { className: 'bg-primary', textClass: 'text-primary-foreground' },
  lightGold: { className: 'bg-primary/20', textClass: 'text-foreground' },
  lightGray: { className: 'bg-secondary', textClass: 'text-foreground' },
  white: { className: 'bg-surface', textClass: 'text-foreground' },
}

export const ContainerBlockComponent: React.FC<ContainerBlock> = ({
  style = 'secondary',
  padding = 'default',
  width = 'contained',
  rounded,
  backgroundOverride,
  customBackgroundColor,
  content,
}) => {
  const v = getBlockVariant(style)
  const pad = paddings[padding as keyof typeof paddings] ?? paddings.default

  const hasOverride = backgroundOverride && backgroundOverride !== 'none'
  const isCustom = backgroundOverride === 'custom' && customBackgroundColor
  const override = hasOverride && !isCustom ? bgOverrides[backgroundOverride] : null

  const bgClass = override ? override.className : (style !== 'none' ? v.bg : '')
  const textClass = override ? override.textClass : v.text
  const hasBg = !!(override || isCustom || style !== 'none')

  const inner = (
    <div
      className={cn(bgClass, textClass, pad, rounded && 'rounded-lg')}
      style={isCustom ? { backgroundColor: customBackgroundColor, ...v.linkStyle } : v.linkStyle}
    >
      <div className={width === 'full' ? 'container mx-auto px-px-sm' : ''}>
        {content && (
          <RichText data={content} enableGutter={false} enableProse={!hasBg} />
        )}
      </div>
    </div>
  )

  if (width === 'contained') {
    return (
      <div className="container mx-auto px-px-sm">
        {inner}
      </div>
    )
  }

  return inner
}
