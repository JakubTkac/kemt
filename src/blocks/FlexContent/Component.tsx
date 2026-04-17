import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'
import { getBlockVariant } from '@/utilities/blockStyles'

import type { FlexContentBlock as FlexContentBlockProps } from '@/payload-types'

const paddings = {
  none: '',
  sm: 'py-py-sm px-px-sm',
  default: 'py-py-md px-px-md',
  lg: 'py-py-xl px-px-lg',
}

// Tailwind gap tokens for column spacing — keep in sync with rowGaps below.
const columnGaps = {
  tight: 'gap-x-sp-sm',
  default: 'gap-x-sp-lg',
  wide: 'gap-x-sp-xl',
}

const rowGaps = {
  tight: 'gap-y-sp-sm',
  default: 'gap-y-sp-lg',
  wide: 'gap-y-sp-xl',
}

// Numeric gap (in rem) used inside `flex-basis: calc(X% - gap)` so columns
// reserve room for the visual gap and don't wrap one too early.
const COLUMN_GAP_REM: Record<NonNullable<FlexContentBlockProps['columnGap']>, number> = {
  tight: 1, // sp-sm
  default: 2, // sp-lg
  wide: 2.5, // sp-xl
}

const clampWidth = (raw: number | null | undefined): number => {
  if (typeof raw !== 'number' || Number.isNaN(raw)) return 50
  if (raw < 5) return 5
  if (raw > 100) return 100
  return raw
}

export const FlexContentBlockComponent: React.FC<FlexContentBlockProps> = (props) => {
  const {
    columns,
    style = 'none',
    padding = 'none',
    columnGap = 'default',
    rowGap = 'default',
  } = props

  const v = getBlockVariant(style)
  const pad = paddings[padding as keyof typeof paddings] ?? paddings.none
  const colGapClass = columnGaps[columnGap as keyof typeof columnGaps] || columnGaps.default
  const rowGapClass = rowGaps[rowGap as keyof typeof rowGaps] || rowGaps.default
  const isOutline = style === 'outline' || style === 'outlinePrimary'

  const gapRem = COLUMN_GAP_REM[(columnGap as keyof typeof COLUMN_GAP_REM) || 'default'] ?? 2

  // Mobile breakpoint stacks columns to full width — see `.flex-content-row`
  // override in globals.css.
  const flexRow = (
    <div className={cn('flex flex-wrap flex-content-row', colGapClass, rowGapClass)}>
      {columns &&
        columns.length > 0 &&
        columns.map((col, index) => {
          const width = clampWidth(col.width)
          // Subtract a fraction of gap proportional to the column's share of the row,
          // so a single 100% column is full width and two 50% columns sit side by side
          // even with the visual gap added.
          const basis = `calc(${width}% - ${(gapRem * (width / 100)).toFixed(3)}rem)`
          return (
            <div
              key={index}
              className="min-w-0"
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
          {flexRow}
        </div>
      </div>
    )
  }

  return (
    <div className={cn(v.bg, v.text, pad)} style={v.linkStyle}>
      <div className="container mx-auto px-px-sm">{flexRow}</div>
    </div>
  )
}
