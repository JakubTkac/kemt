import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { NoticeCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaAlt, getMediaUrl } from '@/utilities/getMediaUrl'
import RichText from '@/components/RichText'
import { Icon } from '@/components/Icon'
import { getBlockVariant } from '@/utilities/blockStyles'

export const NoticeCardBlockComponent: React.FC<NoticeCardBlock & { locale?: string }> = ({
  cards,
  variant = 'default',
}) => {
  if (!cards || cards.length === 0) return null

  const v = getBlockVariant(variant)

  return (
    <div className="container mx-auto px-px-sm">
      <div
        className={`grid gap-sp-md ${
          cards.length === 1
            ? 'grid-cols-1'
            : cards.length === 3
              ? 'grid-cols-1 md:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        {cards.map((card, index) => {
          const imageMedia = card.image as Media | undefined

          const href = card.enableLink
            ? card.link?.type === 'reference' &&
              typeof card.link.reference?.value === 'object' &&
              card.link.reference.value.slug
              ? getCollectionUrl(
                  card.link.reference.relationTo as LinkableCollection,
                  card.link.reference.value.slug,
                )
              : card.link?.url || undefined
            : undefined

          const linkLabel = card.link?.label || ''
          const newTabProps = card.link?.newTab
            ? { target: '_blank' as const, rel: 'noopener noreferrer' }
            : {}

          return (
            <div
              key={index}
              className={`flex h-full flex-col justify-between overflow-hidden ${v.card}`}
            >
              {/* Content area */}
              <div className="flex flex-col gap-sp-xs px-px pt-8 md:gap-sp-md md:px-px-lg">
                {/* Icon or Image circle + Title row */}
                <div className="flex items-center gap-sp">
                  {imageMedia?.url ? (
                    <div className="relative h-element w-element shrink-0 overflow-hidden rounded-full">
                      <NextImage
                        src={getMediaUrl(imageMedia.url, imageMedia.updatedAt)}
                        alt={getMediaAlt(imageMedia)}
                        fill
                        className="object-cover"
                        sizes="60px"
                      />
                    </div>
                  ) : card.icon ? (
                    <div className={`flex h-element w-element shrink-0 items-center justify-center rounded-full ${v.iconCircle}`}>
                      <Icon name={card.icon} className={`h-4 w-4 ${v.iconColor}`} />
                    </div>
                  ) : null}
                  {card.title && (
                    <h3 className={`text-block-base font-semibold md:text-block-xl ${v.title}`}>
                      {card.title}
                    </h3>
                  )}
                </div>

                {/* Rich text content */}
                {card.content && (
                  <div className="pb-4">
                    <RichText data={card.content} enableGutter={false} enableProse={false} />
                  </div>
                )}
              </div>

              {/* Footer link */}
              {href && (
                <Link
                  href={href}
                  className={`group mt-auto flex items-center gap-2.5 px-px-xs py-py-sm no-underline transition-all duration-200 hover:gap-3 md:px-px md:py-py ${v.footer}`}
                  {...newTabProps}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                  >
                    <path
                      d="M14 6L20 12L14 18L12.6 16.55L16.15 13L4 13L4 11L16.15 11L12.6 7.45L14 6Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="text-block-sm font-semibold md:text-block-base">
                    {linkLabel}
                  </span>
                </Link>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
