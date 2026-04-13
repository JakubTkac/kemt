import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { NoticeCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import RichText from '@/components/RichText'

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
          const icon = card.icon as Media | undefined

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
              className="flex flex-col justify-between overflow-hidden bg-foreground text-background"
            >
              <div className="flex flex-col gap-3 px-4 pb-0 pt-4 md:gap-6 md:px-8 md:pt-8">
                {icon?.url && (
                  <div className="flex items-center gap-5">
                    <div className="relative h-[60px] w-[60px] shrink-0 overflow-hidden rounded-full">
                      <NextImage
                        src={icon.url}
                        alt={icon.alt || ''}
                        fill
                        className="object-cover"
                        sizes="60px"
                      />
                    </div>
                  </div>
                )}
                {card.content && (
                  <RichText data={card.content} enableGutter={false} enableProse={false} />
                )}
              </div>

              {href && (
                <div className="mt-8 flex items-center gap-2.5 bg-primary p-3 md:p-5">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14 6L20 12L14 18L12.6 16.55L16.15 13L4 13L4 11L16.15 11L12.6 7.45L14 6Z"
                      fill="currentColor"
                    />
                  </svg>
                  <Link
                    href={href}
                    className="text-sm font-semibold no-underline md:text-base"
                    {...newTabProps}
                  >
                    {linkLabel}
                  </Link>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
