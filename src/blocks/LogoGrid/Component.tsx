import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { LogoGridBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { cn } from '@/utilities/ui'

const columnClasses: Record<string, string> = {
  '3': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
  '4': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  '5': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
  '6': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
  '7': 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7',
  '8': 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8',
}

type LogoGridItem = NonNullable<LogoGridBlock['items']>[number]

function getItemHref(link?: LogoGridItem['link']): string | undefined {
  if (!link) return undefined
  if (
    link.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
  ) {
    return getCollectionUrl(
      link.reference.relationTo as LinkableCollection,
      link.reference.value.slug,
    )
  }
  return link.url || undefined
}

export const LogoGridBlockComponent: React.FC<LogoGridBlock> = ({
  items,
  columns,
  grayscale,
  showDescriptions,
}) => {
  if (!items || items.length === 0) return null

  const gridClass = columnClasses[columns || '8'] || columnClasses['8']

  return (
    <div className="container mx-auto px-px-sm">
      <div className={cn('grid gap-sp', gridClass)}>
        {items.map((item, i) => {
          const media = item.image as Media | undefined
          if (!media?.url) return null

          const href = item.enableLink ? getItemHref(item.link) : undefined
          const newTabProps = item.link?.newTab
            ? { target: '_blank' as const, rel: 'noopener noreferrer' }
            : {}

          const imageContent = (
            <div className="flex flex-col items-center gap-sp-sm">
              <div className="flex items-center justify-center w-full">
                <NextImage
                  src={getMediaUrl(media.url, media.updatedAt)}
                  alt={media.alt || item.description || ''}
                  width={150}
                  height={80}
                  sizes="(min-width: 1024px) 150px, (min-width: 640px) 25vw, 50vw"
                  className={cn(
                    'h-auto w-full object-contain',
                    grayscale && 'grayscale transition-all duration-300 hover:grayscale-0',
                  )}
                  style={{ maxHeight: '80px' }}
                />
              </div>
              {showDescriptions && item.description && (
                <p className="text-center text-block-sm text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
          )

          if (href) {
            return (
              <Link key={item.id || i} href={href} {...newTabProps} className="block">
                {imageContent}
              </Link>
            )
          }

          return <div key={item.id || i}>{imageContent}</div>
        })}
      </div>
    </div>
  )
}
