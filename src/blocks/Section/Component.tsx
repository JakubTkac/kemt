import React from 'react'
import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { toSlug } from '@/utilities/toSlug'
import { cn } from '@/utilities/ui'
import { getBlockVariant } from '@/utilities/blockStyles'

export const SectionBlockComponent: React.FC<SectionBlock> = ({
  heading,
  content,
  style = 'none',
}) => {
  if (!heading) return null

  const id = toSlug(heading)
  const v = getBlockVariant(style)
  const hasBg = style !== 'none'
  const isOutline = style === 'outline' || style === 'outlinePrimary'

  const inner = (
    <div
      className={cn(
        'flex flex-col gap-sp-md pb-section',
        hasBg ? 'pb-0' : 'border-b border-border',
        v.text,
      )}
    >
      <h2
        id={id}
        className={cn(
          'border-l-[length:var(--bar)] pl-accent-indent text-block-lg md:text-block-xl font-bold scroll-mt-anchor-offset',
          v.accent,
          v.title,
        )}
      >
        <a href={`#${id}`}>{heading}</a>
      </h2>
      {content && <RichText data={content} enableGutter={false} enableProse={false} />}
    </div>
  )

  if (isOutline) {
    return (
      <section aria-labelledby={id} className="container mx-auto px-px-sm">
        <div className={cn(v.bg, 'py-section')} style={v.linkStyle}>
          {inner}
        </div>
      </section>
    )
  }

  return (
    <section
      aria-labelledby={id}
      className={cn(hasBg ? v.bg : '', hasBg ? 'py-section' : '')}
      style={v.linkStyle}
    >
      <div className="container mx-auto px-px-sm">{inner}</div>
    </section>
  )
}
