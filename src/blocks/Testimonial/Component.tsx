import React from 'react'
import NextImage from 'next/image'
import type { TestimonialBlock, Media } from '@/payload-types'
import { User } from 'lucide-react'

export const TestimonialBlockComponent: React.FC<TestimonialBlock> = ({ items }) => {
  if (!items || items.length === 0) return null

  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col gap-8">
        {items.map((item, i) => {
          const avatar = item.avatar as Media | undefined

          return (
            <div
              key={item.id || i}
              className="relative bg-secondary px-6 py-5 border-b-[6px] border-primary sm:px-8 lg:px-14 xl:px-20"
            >
              <div className="flex items-center gap-5 mb-4">
                <div className="relative flex h-[60px] w-[60px] min-w-[60px] items-center justify-center overflow-hidden rounded-full bg-muted-foreground md:h-[100px] md:w-[100px] md:min-w-[100px]">
                  {avatar?.url ? (
                    <NextImage
                      src={avatar.url}
                      alt={avatar.alt || item.name}
                      width={100}
                      height={100}
                      className="absolute top-0 left-0 h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-8 w-8 text-white md:h-12 md:w-12" />
                  )}
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="text-base font-bold text-foreground md:text-xl">{item.name}</h3>
                  {item.subtitle && (
                    <p className="text-xs text-foreground md:text-sm">{item.subtitle}</p>
                  )}
                </div>
              </div>
              {item.quote && (
                <p className="text-center text-foreground italic">{item.quote}</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
