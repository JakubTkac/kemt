import React from 'react'
import NextImage from 'next/image'
import type { TestimonialBlock, Media } from '@/payload-types'
import { User } from 'lucide-react'
import { getBlockVariant } from '@/utilities/blockStyles'

export const TestimonialBlockComponent: React.FC<TestimonialBlock> = ({ items, style = 'secondary', columns = '1' }) => {
  if (!items || items.length === 0) return null

  const v = getBlockVariant(style)
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  const isOutline = style === 'outline' || style === 'outlinePrimary'
  const gridClass = columns === '2' ? 'grid grid-cols-1 md:grid-cols-2 gap-sp-lg' : 'flex flex-col gap-sp-lg'

  return (
    <div className="container mx-auto px-px-sm">
      <div className={gridClass}>
        {items.map((item, i) => {
          const avatar = item.avatar as Media | undefined

          return (
            <div
              key={item.id || i}
              className={`relative px-px py-py border-b-[length:var(--bar-lg)] sm:px-px-lg ${v.accent} ${bgOnly || 'bg-card'} ${v.text} ${style === 'outline' ? 'border-x border-t border-secondary' : style === 'outlinePrimary' ? 'border-x border-t border-primary' : ''}`}
            >
              <div className="flex items-center gap-sp mb-sp-sm">
                <div className={`relative flex h-element w-element min-w-element items-center justify-center overflow-hidden rounded-full md:h-element-lg md:w-element-lg md:min-w-element-lg ${v.iconCircle}`}>
                  {avatar?.url ? (
                    <NextImage
                      src={avatar.url}
                      alt={avatar.alt || item.name}
                      width={100}
                      height={100}
                      className="absolute top-0 left-0 h-full w-full object-cover"
                    />
                  ) : (
                    <User className={`h-8 w-8 md:h-12 md:w-12 ${v.iconColor}`} />
                  )}
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className={`text-block-base font-bold md:text-block-xl ${v.title}`}>{item.name}</h3>
                  {item.subtitle && (
                    <p className="text-block-xs opacity-80 md:text-block-sm">{item.subtitle}</p>
                  )}
                </div>
              </div>
              {item.quote && (
                <p className="text-center">{item.quote}</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
