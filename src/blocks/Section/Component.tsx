import React from 'react'
import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { toSlug } from '@/utilities/toSlug'
import { cn } from '@/utilities/ui'

const bgPresets: Record<string, { className: string; textClassName?: string }> = {
  black: { className: 'bg-foreground', textClassName: 'text-background' },
  darkGray: { className: 'bg-muted-foreground', textClassName: 'text-background' },
  gold: { className: 'bg-primary', textClassName: 'text-primary-foreground' },
  lightGold: { className: 'bg-primary/20' },
  lightGray: { className: 'bg-secondary' },
  white: { className: 'bg-surface' },
}

export const SectionBlockComponent: React.FC<SectionBlock> = ({
  heading,
  content,
  backgroundColor,
  customBackgroundColor,
}) => {
  if (!heading) return null

  const id = toSlug(heading)
  const hasBg = backgroundColor && backgroundColor !== 'none'
  const preset = backgroundColor && bgPresets[backgroundColor]
  const isCustom = backgroundColor === 'custom' && customBackgroundColor
  const textClass = preset?.textClassName || (isCustom ? 'text-white' : '')

  return (
    <div
      className={cn(hasBg && 'py-section', preset?.className)}
      style={isCustom ? { backgroundColor: customBackgroundColor } : undefined}
    >
      <div className="container mx-auto px-px-sm">
        <div className={cn('flex flex-col gap-sp-md border-b border-border pb-section', hasBg && 'border-b-0 pb-0', textClass)}>
          <h2
            id={id}
            className={cn(
              'border-l-[length:var(--bar)] border-primary pl-accent-indent text-block-lg md:text-block-xl font-bold scroll-mt-28',
              textClass || 'text-foreground',
              hasBg && 'border-white/40',
            )}
          >
            <a href={`#${id}`}>{heading}</a>
          </h2>
          {content && (
            <RichText data={content} enableGutter={false} enableProse={false} />
          )}
        </div>
      </div>
    </div>
  )
}
