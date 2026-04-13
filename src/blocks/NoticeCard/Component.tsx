import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { NoticeCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import RichText from '@/components/RichText'
import { Icon } from '@/components/Icon'

export const NoticeCardBlockComponent: React.FC<NoticeCardBlock & { locale?: string }> = ({
  cards,
}) => {
  if (!cards || cards.length === 0) return null

  return (
    <div className="container mx-auto px-4">
      <div
        className={`grid gap-6 ${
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
              className="flex h-full flex-col justify-between overflow-hidden bg-foreground text-background"
            >
              {/* Content area */}
              <div className="flex flex-col gap-3 px-4 pt-8 md:gap-6 md:px-8">
                {/* Icon or Image circle + Title row */}
                <div className="flex items-center gap-5">
                  {imageMedia?.url ? (
                    <div className="relative h-[60px] w-[60px] shrink-0 overflow-hidden rounded-full">
                      <NextImage
                        src={imageMedia.url}
                        alt={imageMedia.alt || ''}
                        fill
                        className="object-cover"
                        sizes="60px"
                      />
                    </div>
                  ) : card.icon ? (
                    <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-primary/30">
                      <Icon name={card.icon} className="h-4 w-4 text-background" />
                    </div>
                  ) : null}
                  {card.title && (
                    <h4 className="text-base font-semibold text-background md:text-xl">
                      {card.title}
                    </h4>
                  )}
                </div>

                {/* Rich text content */}
                {card.content && (
                  <div className="pb-4">
                    <RichText data={card.content} enableGutter={false} enableProse={false} />
                  </div>
                )}
              </div>

              {/* Gold footer link */}
              {href && (
                <Link
                  href={href}
                  className="mt-auto flex items-center gap-2.5 bg-primary p-3 text-foreground no-underline md:p-5"
                  {...newTabProps}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M14 6L20 12L14 18L12.6 16.55L16.15 13L4 13L4 11L16.15 11L12.6 7.45L14 6Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="text-sm font-semibold md:text-base">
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
