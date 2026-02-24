import React from 'react'
import type { SectionBlock } from '@/payload-types'
import RichText from '@/components/RichText'

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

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
