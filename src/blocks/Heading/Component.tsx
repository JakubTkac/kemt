import React from 'react'
import type { HeadingBlock } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { toSlug } from '@/utilities/toSlug'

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

const accentAlignmentStyles: Record<string, string> = {
  left: 'mr-auto',
  center: 'mx-auto',
  right: 'ml-auto',
}

export const HeadingBlockComponent: React.FC<HeadingBlock> = ({
  text,
  level,
  alignment,
  style,
}) => {
  if (!text) return null

  const Tag = (level ?? 'h2') as React.ElementType
  const headingLevel = level ?? 'h2'
  const isAnchored = headingLevel === 'h1' || headingLevel === 'h2'
  const id = isAnchored ? toSlug(text) : undefined
  const effectiveStyle = style || 'none'
  const isLeftBorder = effectiveStyle === 'leftBorder'

  const headingContent = isAnchored ? (
    <a href={`#${id}`}>{text}</a>
  ) : (
    text
  )

  return (
    <div className={cn('container mx-auto px-px-sm', alignmentStyles[alignment ?? 'left'])}>
      <div className="inline-block">
        <Tag
          id={id}
          className={cn(
            levelStyles[headingLevel],
            'text-foreground scroll-mt-28',
            isLeftBorder && 'border-l-[length:var(--bar)] border-primary pl-accent-indent',
          )}
        >
          {headingContent}
        </Tag>
        {effectiveStyle === 'underline' && (
          <div className="h-1 bg-primary mt-sp-sm" />
        )}
      </div>
    </div>
  )
}
