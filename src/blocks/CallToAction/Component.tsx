import React from 'react'

import type { CallToActionBlock as CTABlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { toSlug } from '@/utilities/toSlug'
import { getBlockVariant } from '@/utilities/blockStyles'
import { cn } from '@/utilities/ui'

export const CallToActionBlock: React.FC<CTABlockProps> = ({ heading, description, links, accentColor }) => {
  if (!heading) return null

  const id = toSlug(heading)

  const accentBorders: Record<string, string> = {
    dark: 'border-dark',
    primary: 'border-primary',
    primaryLight: 'border-primary/40',
    secondary: 'border-secondary',
    outline: 'border-foreground',
  }
  const borderClass = accentColor && accentColor !== 'none'
    ? accentBorders[accentColor] || 'border-primary'
    : 'border-primary'

  return (
    <div className="container mx-auto px-px-sm">
      <div className={cn('flex flex-col gap-sp-sm border-b-[length:var(--bar-lg)] pb-section md:flex-row md:flex-wrap md:items-start md:justify-between', borderClass)}>
        <div className="flex w-full flex-col gap-sp-md md:w-auto md:flex-1">
          <h2
            id={id}
            className={cn(
              'border-l-[length:var(--bar)] pl-accent-indent text-block-lg md:text-block-xl font-bold text-foreground scroll-mt-28',
              borderClass,
            )}
          >
            <a href={`#${id}`}>{heading}</a>
          </h2>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
        {links && links.length > 0 && (
          <div className="flex w-full flex-col items-end gap-sp-sm md:h-auto md:w-auto">
            {links.map(({ link }, i) => (
              <CMSLink key={i} size="lg" {...link} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
