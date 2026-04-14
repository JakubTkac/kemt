import React from 'react'
import type { HeadingBlock } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { toSlug } from '@/utilities/toSlug'
import { getBlockVariant } from '@/utilities/blockStyles'

const levelStyles: Record<string, string> = {
  h1: 'text-4xl lg:text-5xl font-bold tracking-tight',
  h2: 'text-3xl lg:text-4xl font-bold tracking-tight',
  h3: 'text-2xl lg:text-3xl font-semibold',
  h4: 'text-xl lg:text-2xl font-semibold',
  h5: 'text-lg lg:text-xl font-medium',
  h6: 'text-base lg:text-lg font-medium',
}

const alignmentStyles: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

const margins: Record<string, string> = {
  none: '',
  sm: 'pb-4',
  default: 'pb-8',
  lg: 'pb-16',
}

export const HeadingBlockComponent: React.FC<HeadingBlock> = ({
  text,
  level,
  sizeOverride,
  alignment,
  style,
  accentColor,
  marginBottom,
}) => {
  if (!text) return null

  const Tag = (level ?? 'h2') as React.ElementType
  const headingLevel = level ?? 'h2'
  const visualSize = sizeOverride || headingLevel
  const isAnchored = headingLevel === 'h1' || headingLevel === 'h2'
  const id = isAnchored ? toSlug(text) : undefined
  const effectiveStyle = style || 'none'
  const isLeftBorder = effectiveStyle === 'leftBorder'
  const v = getBlockVariant(accentColor || 'none')
  const accentClass = accentColor && accentColor !== 'none' ? v.accent : 'border-primary'
  const underlineBg = accentColor && accentColor !== 'none' ? v.bg.split(' ')[0] : 'bg-primary'
  const mb = margins[marginBottom as keyof typeof margins] ?? margins.none

  const headingContent = isAnchored ? (
    <a href={`#${id}`}>{text}</a>
  ) : (
    text
  )

  return (
    <div className={cn('container mx-auto px-px-sm', alignmentStyles[alignment ?? 'left'], mb)}>
      <div className="inline-block">
        <Tag
          id={id}
          className={cn(
            levelStyles[visualSize],
            'text-foreground scroll-mt-28',
            isLeftBorder && `border-l-[length:var(--bar)] ${accentClass} pl-accent-indent`,
          )}
        >
          {headingContent}
        </Tag>
        {effectiveStyle === 'underline' && (
          <div className={cn('h-1 mt-sp-sm', underlineBg)} />
        )}
      </div>
    </div>
  )
}
