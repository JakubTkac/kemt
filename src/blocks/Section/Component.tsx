import React from 'react'
import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { toSlug } from '@/utilities/toSlug'
import { cn } from '@/utilities/ui'
import { getBlockVariant } from '@/utilities/blockStyles'

const paddings = {
  none: '',
  sm: 'py-py-sm',
  default: 'py-py-md',
  lg: 'py-py-xl',
}

export const SectionBlockComponent: React.FC<SectionBlock> = ({
  heading,
  content,
  style = 'none',
  padding = 'none',
}) => {
  if (!heading) return null

  const id = toSlug(heading)
  const v = getBlockVariant(style)
  const hasBg = style !== 'none'
  const pad = paddings[padding as keyof typeof paddings] ?? paddings.none

  return (
    <div
      className={cn(hasBg ? v.bg : '', hasBg ? 'py-section' : '', pad)}
      style={v.linkStyle}
    >
      <div className="container mx-auto px-px-sm">
        <div className={cn('flex flex-col gap-sp-md pb-section', hasBg ? 'pb-0' : 'border-b border-border', v.text)}>
          <h2
            id={id}
            className={cn(
              'border-l-[length:var(--bar)] pl-accent-indent text-block-lg md:text-block-xl font-bold scroll-mt-28',
              v.accent,
              v.title,
            )}
          >
            <a href={`#${id}`}>{heading}</a>
          </h2>
          {content && (
            <RichText data={content} enableGutter={false} enableProse={!hasBg} />
          )}
        </div>
      </div>
    </div>
  )
}
