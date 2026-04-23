import React from 'react'
import type { FindMore } from '@/payload-types'
import { CMSLink } from '@/components/Link'

export const FindMoreComponent: React.FC<{ data: FindMore }> = ({ data }) => {
  const { heading, columns } = data

  if (!columns || columns.length === 0) return null

  const headingId = 'find-more-heading'

  return (
    <aside aria-labelledby={headingId} className="container mx-auto px-4 pb-10">
      <div className="border-t border-border grid w-full grid-cols-1 gap-6 pt-14 pb-6 md:grid-cols-[auto_1fr] md:pr-14">
        <h2 id={headingId} className="text-base font-semibold md:text-3xl">
          {heading}
        </h2>
        <div className="flex justify-end gap-10">
          {columns.map((col, colIndex) => (
            <div key={col.id || colIndex} className="flex flex-col gap-2 md:gap-4">
              {col.links?.map(({ link }, linkIndex) => (
                <CMSLink
                  key={linkIndex}
                  {...link}
                  appearance="inline"
                  className="text-xs font-normal md:text-base cursor-pointer"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
