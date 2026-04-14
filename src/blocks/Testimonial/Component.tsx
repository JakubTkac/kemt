import React from 'react'
import NextImage from 'next/image'
import type { TestimonialBlock, Media } from '@/payload-types'
import { User } from 'lucide-react'

export const TestimonialBlockComponent: React.FC<TestimonialBlock> = ({ items }) => {
  if (!items || items.length === 0) return null

  return (
    <div className="container mx-auto px-px-sm">
      <div className="flex flex-col gap-sp-lg">
        {items.map((item, i) => {
          const avatar = item.avatar as Media | undefined

          return (
            <div
              key={item.id || i}
              className="relative bg-secondary px-px py-py border-b-[length:var(--bar-lg)] border-primary sm:px-px-lg"
            >
              <div className="flex items-center gap-sp mb-sp-sm">
                <div className="relative flex h-element w-element min-w-element items-center justify-center overflow-hidden rounded-full bg-muted-foreground md:h-element-lg md:w-element-lg md:min-w-element-lg">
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
                  <h3 className="text-block-base font-bold text-foreground md:text-block-xl">{item.name}</h3>
                  {item.subtitle && (
                    <p className="text-block-xs text-foreground md:text-block-sm">{item.subtitle}</p>
                  )}
                </div>
              </div>
              {item.quote && (
                <p className="text-center text-foreground">{item.quote}</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
