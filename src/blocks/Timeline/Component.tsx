import React from 'react'
import type { TimelineBlock } from '@/payload-types'

export const TimelineBlockComponent: React.FC<TimelineBlock> = ({ items }) => {
  if (!items || items.length < 2) return null

  return (
    <div className="container mx-auto px-px-sm">
      <div className="overflow-x-auto">
        <div className="relative w-full min-h-[40px] flex items-center">
          {/* Horizontal line */}
          <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-foreground -translate-y-1/2" />

          {/* Milestones */}
          <div
            className="relative w-full flex justify-between"
            style={{ minWidth: items.length > 6 ? `${items.length * 5}rem` : undefined }}
          >
            {items.map((item, i) => (
              <div key={item.id || i} className="flex flex-col items-center gap-2">
                {/* Dot */}
                <div className="relative z-10 w-4 h-4 rounded-full bg-foreground shrink-0 md:w-5 md:h-5" />
                {/* Label */}
                <span className="text-xs font-semibold text-foreground whitespace-nowrap md:text-sm lg:text-base">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
