import React from 'react'

import type { CallToActionBlock as CTABlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { toSlug } from '@/utilities/toSlug'

export const CallToActionBlock: React.FC<CTABlockProps> = ({ heading, description, links }) => {
  if (!heading) return null

  const id = toSlug(heading)

  return (
    <div className="container mx-auto px-px-sm">
      <div className="flex flex-col gap-sp-sm border-b-[length:var(--bar-lg)] border-primary pb-section md:flex-row md:flex-wrap md:items-start md:justify-between">
        <div className="flex w-full flex-col gap-sp-md md:w-auto md:flex-1">
          <h2
            id={id}
            className="border-l-[length:var(--bar)] border-primary pl-accent-indent text-block-lg md:text-block-xl font-bold text-foreground scroll-mt-28"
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
