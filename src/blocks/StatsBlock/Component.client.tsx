'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import type { StatsBlock as StatsBlockType, Media } from '@/payload-types'
import { getMediaAlt } from '@/utilities/getMediaUrl'
import * as Separator from '@radix-ui/react-separator'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'
import { DotNav } from '@/components/DotNav'

interface StatsBlockClientProps {
  block: StatsBlockType
}

function StatItem({ item }: { item: StatsBlockType['items'][number] }) {
  const icon = item.icon as Media | undefined

  return (
    <div className="flex flex-col items-start gap-sp-sm">
      {/* Gold circle icon */}
      <div className="w-element-sm h-element-sm rounded-full bg-primary flex items-center justify-center flex-shrink-0">
        {icon?.url && (
          <Image
            src={icon.url}
            alt={getMediaAlt(icon)}
            width={28}
            height={28}
            className="object-contain"
          />
        )}
      </div>

      {/* Value */}
      <span className="text-4xl lg:text-5xl font-bold text-secondary-foreground leading-tight">
        {item.value}
      </span>

      {/* Description */}
      <p className="text-sm text-secondary-foreground/60 leading-snug">{item.description}</p>
    </div>
  )
}

export const StatsBlockClient: React.FC<StatsBlockClientProps> = ({ block }) => {
  const { heading, items } = block ?? {}
  const [activeMobile, setActiveMobile] = useState(0)

  if (!items || items.length === 0) return null

  return (
    <section className="relative bg-secondary" aria-labelledby="stats-heading">
      <div className="container mx-auto px-px-sm">
        {/* ─── Desktop (md+): title left, stats right ─── */}
        <div className="hidden md:flex py-section-lg items-start gap-sp-xl">
          <h2
            id="stats-heading"
            className="text-2xl lg:text-3xl font-bold text-secondary-foreground shrink-0 max-w-[280px]"
          >
            {heading}
          </h2>

          <div className="flex flex-1 items-start justify-between gap-sp-lg">
            {items.map((item, i) => (
              <StatItem key={i} item={item} />
            ))}
          </div>
        </div>

        {/* ─── Mobile (below md): stacked with carousel ─── */}
        <div className="md:hidden py-section">
          <h2
            id="stats-heading-mobile"
            className="text-2xl font-bold text-secondary-foreground mb-8"
          >
            {heading}
          </h2>

          <VisuallyHidden.Root aria-live="polite" aria-atomic="true">
            Stat {activeMobile + 1} of {items.length}
          </VisuallyHidden.Root>

          <StatItem item={items[activeMobile]} />

          <DotNav
            total={items.length}
            active={activeMobile}
            onSelect={setActiveMobile}
            ariaLabel="Stats navigation"
            className="mt-6"
          />
        </div>
      </div>

      {/* Bottom gold border */}
      <Separator.Root decorative className="h-1 bg-primary" />
    </section>
  )
}
