import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { TestimonialBlock, Media, Contact } from '@/payload-types'
import { User } from 'lucide-react'
import { getBlockVariant } from '@/utilities/blockStyles'
import { getCollectionUrl } from '@/utilities/getCollectionUrl'
import { getMediaUrl } from '@/utilities/getMediaUrl'

// Avatar uses `aspect-square w-element-X max-w-[N%]`:
// - On wide parents the size token caps the width.
// - On narrow parents the percentage caps it instead, so the avatar shrinks
//   proportionally with the column and never starves the text panel of space.
// `aspect-square` keeps the circle round at any width.
const sizeClasses = {
  xs: {
    avatar: 'aspect-square w-element-sm max-w-[20%]',
    name: 'text-block-sm font-bold md:text-block-base',
    subtitle: 'text-block-xs opacity-80',
    icon: 'size-icon-sm md:size-icon-lg',
  },
  sm: {
    avatar: 'aspect-square w-element max-w-[25%]',
    name: 'text-block-base font-bold md:text-block-lg',
    subtitle: 'text-block-xs opacity-80 md:text-block-sm',
    icon: 'size-icon md:size-element-xs',
  },
  md: {
    avatar: 'aspect-square w-element-lg max-w-[30%]',
    name: 'text-block-base font-bold md:text-block-xl',
    subtitle: 'text-block-xs opacity-80 md:text-block-sm',
    icon: 'size-icon-lg md:size-element-xs',
  },
  lg: {
    avatar: 'aspect-square w-element-xl max-w-[35%]',
    name: 'text-block-lg font-bold md:text-block-2xl',
    subtitle: 'text-block-sm opacity-80 md:text-block-base',
    icon: 'size-element-xs md:size-element-sm',
  },
} as const

export const TestimonialBlockComponent: React.FC<TestimonialBlock> = ({ items, style = 'secondary', columns = '1', size: sizeProp }) => {
  if (!items || items.length === 0) return null

  const size = sizeProp ?? 'md'
  const v = getBlockVariant(style)
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  const gridClass = columns === '2' ? 'grid grid-cols-1 md:grid-cols-2 gap-sp-lg' : 'flex flex-col gap-sp-lg'
  const s = sizeClasses[(size as keyof typeof sizeClasses)] || sizeClasses.md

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
              <div className={`relative flex items-center justify-center overflow-hidden rounded-full ${s.avatar} ${v.iconCircle}`}>
                {avatarMedia?.url ? (
                  <NextImage
                    src={getMediaUrl(avatarMedia.url, avatarMedia.updatedAt)}
                    alt={avatarMedia.alt || displayName}
                    width={200}
                    height={200}
                    sizes="(min-width: 768px) 160px, 100px"
                    className="absolute top-0 left-0 h-full w-full object-cover"
                  />
                ) : (
                  <User className={`${s.icon} ${v.iconColor}`} />
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className={`${s.name} break-words ${v.title}`}>{displayName}</h3>
                {displaySubtitle && (
                  <p className={`${s.subtitle} break-words`}>{displaySubtitle}</p>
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
