import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'
import { getBlockVariant } from '@/utilities/blockStyles'
import { toSlug } from '@/utilities/toSlug'

import type { FlexContentBlock as FlexContentBlockProps } from '@/payload-types'

const paddings = {
  none: '',
  sm: 'py-py-sm px-px-sm',
  default: 'py-py-md px-px-md',
  lg: 'py-py-xl px-px-lg',
}

// Column-level padding — same tokens, defaulted to 'sm' so text doesn't hug edges when columns touch.
const columnPaddings = {
  none: '',
  sm: 'px-px-sm py-py-xs',
  default: 'px-px-md py-py-sm',
  lg: 'px-px-lg py-py-md',
}

const rowGaps = {
  none: '',
  tight: 'gap-y-sp-sm',
  default: 'gap-y-sp-lg',
  wide: 'gap-y-sp-xl',
}

const clampWidth = (raw: number | null | undefined): number => {
  if (typeof raw !== 'number' || Number.isNaN(raw)) return 50
  if (raw < 5) return 5
  if (raw > 100) return 100
  return raw
}

export const FlexContentBlockComponent: React.FC<FlexContentBlockProps> = (props) => {
  const { heading, columns, style = 'none', padding = 'none', rowGap = 'default' } = props

  const v = getBlockVariant(style)
  const pad = paddings[padding as keyof typeof paddings] ?? paddings.none
  const rowGapClass = rowGaps[rowGap as keyof typeof rowGaps] ?? rowGaps.default
  const isOutline = style === 'outline' || style === 'outlinePrimary'

  const headingEl = heading ? (
    <h2
      id={toSlug(heading)}
      className="mb-sp-lg border-l-[length:var(--bar)] border-primary pl-accent-indent text-block-lg md:text-block-xl font-bold text-foreground scroll-mt-28"
    >
      <a href={`#${toSlug(heading)}`}>{heading}</a>
    </h2>
  ) : null

  const flexRow = (
    <div className={cn('flex flex-wrap flex-content-row', rowGapClass)}>
      {columns &&
        columns.length > 0 &&
        columns.map((col, index) => {
          const width = clampWidth(col.width)
          const basis = `${width}%`
          const colPad =
            columnPaddings[(col.padding as keyof typeof columnPaddings) ?? 'sm'] ??
            columnPaddings.sm
          return (
            <div
              key={index}
              className={cn('min-w-0', colPad)}
              style={{ flex: `0 0 ${basis}`, maxWidth: basis }}
            >
              {col.richText && (
                <RichText
                  data={col.richText}
                  enableGutter={false}
                  enableProse={style === 'none'}
                />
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
          {flexRow}
        </div>
      </div>
    )
  }

  return (
    <div className={cn(v.bg, v.text, pad)} style={v.linkStyle}>
      <div className="container mx-auto px-px-sm">
        {headingEl}
        {flexRow}
      </div>
    </div>
  )
}
