import React from 'react'
import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { toSlug } from '@/utilities/toSlug'

export const SectionBlockComponent: React.FC<SectionBlock> = ({ heading, content }) => {
  if (!heading) return null

  const id = toSlug(heading)

  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col gap-7 border-b border-border pb-10">
        <h2 id={id} className="border-l-4 border-primary pl-3 text-[30px] font-bold text-foreground scroll-mt-28">
          <a href={`#${id}`}>
            {heading}
          </a>
        </h2>
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
