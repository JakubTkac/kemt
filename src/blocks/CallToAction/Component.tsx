import React from 'react'

import type { CallToActionBlock as CTABlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { toSlug } from '@/utilities/toSlug'

export const CallToActionBlock: React.FC<CTABlockProps> = ({ heading, description, links }) => {
  if (!heading) return null

  const id = toSlug(heading)

  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col gap-4 border-b-[6px] border-primary pb-10 md:flex-row md:flex-wrap md:items-start md:justify-between">
        <div className="flex w-full flex-col gap-7 md:w-auto md:flex-1">
          <h2
            id={id}
            className="border-l-4 border-primary pl-3 text-[30px] font-bold text-foreground scroll-mt-28"
          >
            <a href={`#${id}`}>{heading}</a>
          </h2>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
        {links && links.length > 0 && (
          <div className="flex w-full flex-col items-end gap-4 md:h-auto md:w-auto">
            {links.map(({ link }, i) => (
              <CMSLink key={i} size="lg" {...link} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
