import React from 'react'
import type { BarListBlock } from '@/payload-types'

export const BarListBlockComponent: React.FC<BarListBlock> = ({ items }) => {
  if (!items || items.length === 0) return null

  return (
    <figure className="container mx-auto px-px-sm m-0">
      <ul className="flex flex-col gap-sp list-none m-0 p-0">
        {items.map((item, i) => {
          const lightness = item.lightness ?? 50
          // 0% = darkest shade (80% black + 20% primary), 50% = pure primary, 100% = lightest shade (80% white + 20% primary)
          const bgColor =
            lightness <= 50
              ? `color-mix(in srgb, var(--brand-primary) ${20 + lightness * 1.6}%, black)`
              : `color-mix(in srgb, var(--brand-primary) ${20 + (100 - lightness) * 1.6}%, white)`

          return (
            <li
              key={item.id || i}
              className={`flex items-center px-px py-py font-medium text-block-base ${lightness > 35 ? 'text-foreground' : 'text-background'}`}
              style={{
                backgroundColor: bgColor,
                width: `${item.width || 100}%`,
              }}
            >
              {item.label}
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
