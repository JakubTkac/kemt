import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { TestimonialBlock, Media, Contact } from '@/payload-types'
import { User } from 'lucide-react'
import { getBlockVariant } from '@/utilities/blockStyles'
import { getCollectionUrl } from '@/utilities/getCollectionUrl'

export const TestimonialBlockComponent: React.FC<TestimonialBlock> = ({ items, style = 'secondary', columns = '1' }) => {
  if (!items || items.length === 0) return null

  const v = getBlockVariant(style)
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  const gridClass = columns === '2' ? 'grid grid-cols-1 md:grid-cols-2 gap-sp-lg' : 'flex flex-col gap-sp-lg'

  return (
    <div className="container mx-auto px-px-sm">
      <div className={gridClass}>
        {items.map((item, i) => {
          const isInternal = item.source === 'internal'
          const contact = isInternal && item.contact && typeof item.contact === 'object'
            ? (item.contact as Contact)
            : null

          const displayName = isInternal ? contact?.fullName || '' : item.name || ''
          const displaySubtitle = isInternal ? contact?.subtitle || '' : item.subtitle || ''
          const avatarMedia = isInternal
            ? (contact?.photo as Media | undefined)
            : (item.avatar as Media | undefined)
          const detailHref =
            isInternal && contact?.slug ? getCollectionUrl('contacts', contact.slug) : null

          if (!displayName) return null

          const personBlock = (
            <>
              <div className={`relative flex h-element w-element min-w-element items-center justify-center overflow-hidden rounded-full md:h-element-lg md:w-element-lg md:min-w-element-lg ${v.iconCircle}`}>
                {avatarMedia?.url ? (
                  <NextImage
                    src={avatarMedia.url}
                    alt={avatarMedia.alt || displayName}
                    width={100}
                    height={100}
                    className="absolute top-0 left-0 h-full w-full object-cover"
                  />
                ) : (
                  <User className={`h-8 w-8 md:h-12 md:w-12 ${v.iconColor}`} />
                )}
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className={`text-block-base font-bold md:text-block-xl ${v.title}`}>{displayName}</h3>
                {displaySubtitle && (
                  <p className="text-block-xs opacity-80 md:text-block-sm">{displaySubtitle}</p>
                )}
              </div>
            </>
          )

          return (
            <div
              key={item.id || i}
              className={`relative px-px py-py border-b-[length:var(--bar-lg)] sm:px-px-lg ${v.accent} ${bgOnly || 'bg-card'} ${v.text} ${style === 'outline' ? 'border-x border-t border-secondary' : style === 'outlinePrimary' ? 'border-x border-t border-primary' : ''}`}
            >
              {detailHref ? (
                <Link
                  href={detailHref}
                  className="flex items-center gap-sp mb-sp-sm no-underline hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                >
                  {personBlock}
                </Link>
              ) : (
                <div className="flex items-center gap-sp mb-sp-sm">
                  {personBlock}
                </div>
              )}
              {item.quote && (
                <blockquote className="text-center">{item.quote}</blockquote>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
