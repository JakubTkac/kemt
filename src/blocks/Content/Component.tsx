import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'
import { getBlockVariant } from '@/utilities/blockStyles'
import { toSlug } from '@/utilities/toSlug'

import type { ContentBlock as ContentBlockProps } from '@/payload-types'

const colsSpanClasses = {
  full: '12',
  threeQuarters: '9',
  twoThirds: '8',
  half: '6',
  oneThird: '4',
  oneQuarter: '3',
}

const paddings = {
  none: '',
  sm: 'py-py-xs px-px-xs md:py-py-sm md:px-px-sm',
  default: 'py-py-sm px-px-sm md:py-py-md md:px-px-md',
  lg: 'py-py-sm px-px-sm md:py-py-lg md:px-px-md lg:py-py-xl lg:px-px-lg',
}

const gaps = {
  tight: 'gap-y-4 gap-x-8',
  default: 'gap-y-8 gap-x-16',
  wide: 'gap-y-12 gap-x-24',
}

export const ContentBlock: React.FC<ContentBlockProps> = (props) => {
  const { heading, columns, style = 'none', padding = 'none', columnGap = 'default' } = props

  const v = getBlockVariant(style)
  const pad = paddings[padding as keyof typeof paddings] ?? paddings.none
  const gap = gaps[columnGap as keyof typeof gaps] || gaps.default

  const isOutline = style === 'outline' || style === 'outlinePrimary'

  const headingEl = heading ? (
    <h2
      id={toSlug(heading)}
      className="mb-sp-lg border-l-[length:var(--bar)] border-primary pl-accent-indent text-block-lg md:text-block-xl font-bold text-foreground scroll-mt-anchor-offset"
    >
      <a href={`#${toSlug(heading)}`}>{heading}</a>
    </h2>
  ) : null

  const grid = (
    <div className={cn('grid grid-cols-4 lg:grid-cols-12', gap)}>
      {columns &&
        columns.length > 0 &&
        columns.map((col, index) => {
          const { richText, size } = col

          return (
            <div
              className={cn(`col-span-4 lg:col-span-${colsSpanClasses[size!]}`, {
                'md:col-span-2': size !== 'full',
              })}
              key={index}
            >
              {richText && (
                <RichText data={richText} enableGutter={false} enableProse={style === 'none'} />
              )}
            </div>
          )
        })}
    </div>
  )

  if (isOutline) {
    return (
      <div className="container mx-auto px-px-sm">
        <div className={cn(v.bg, v.text, pad)} style={v.linkStyle}>
          {headingEl}
          {grid}
        </div>
      </div>
    )
  }

  return (
    <div className={cn(v.bg, v.text, pad)} style={v.linkStyle}>
      <div className="container mx-auto px-px-sm">
        {headingEl}
        {grid}
      </div>
    </div>
  )
}
