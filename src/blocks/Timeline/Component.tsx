import React from 'react'
import type { TimelineBlock } from '@/payload-types'

const dotStyles: Record<string, string> = {
  dark: 'bg-foreground',
  primary: 'bg-primary',
  secondary: 'bg-secondary border-2 border-foreground',
  outline: 'bg-surface border-2 border-foreground',
  outlinePrimary: 'bg-surface border-2 border-primary',
}

export const TimelineBlockComponent: React.FC<TimelineBlock> = ({ items }) => {
  if (!items || items.length < 2) return null

  return (
    <div className="container mx-auto px-px-sm">
      <div className="overflow-x-auto">
        <div
          className="relative flex items-start pt-8"
          style={{ minWidth: items.length > 6 ? `${items.length * 5}rem` : undefined }}
        >
          {/* Horizontal line — centered on dots */}
          <div className="absolute left-0 right-0 top-8 h-[3px] bg-foreground -translate-y-1/2" />

          {/* Milestones */}
          <ol className="timeline-list relative w-full flex justify-between list-none m-0 p-0">
            {items.map((item, i) => {
              const dot = dotStyles[(item.dotStyle as string) || 'dark'] || dotStyles.dark
              return (
                <li key={item.id || i} className="flex flex-col items-center">
                  <div
                    className={`relative z-10 w-4 h-4 rounded-full shrink-0 md:w-5 md:h-5 -mt-2 md:-mt-2.5 ${dot}`}
                  />
                  <span className="mt-2 text-xs font-semibold text-foreground whitespace-nowrap md:text-sm lg:text-base">
                    {item.label}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}
