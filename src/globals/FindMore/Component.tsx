import React from 'react'
import type { FindMore } from '@/payload-types'
import { CMSLink } from '@/components/Link'

export const FindMoreComponent: React.FC<{ data: FindMore }> = ({ data }) => {
  const { heading, columns } = data

  if (!columns || columns.length === 0) return null

  return (
    <div className="container mx-auto px-4 pb-10">
      <div className="border-t-[10px] border-primary grid w-full grid-cols-1 gap-6 pt-[60px] pb-6 md:grid-cols-2 md:pr-14">
        <h2 className="text-base font-semibold md:text-3xl">{heading}</h2>
        <div className="flex justify-between gap-6 align-middle">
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
    </div>
  )
}
