import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { CompactCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

export const CompactCardBlockComponent: React.FC<CompactCardBlock & { locale?: string }> = ({
  image,
  title,
  description,
  link,
}) => {
  if (!title) return null

  const media = image as Media | undefined

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
      : link?.url || undefined

  const newTabProps = link?.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  const content = (
    <div className="flex items-center gap-sp-xs py-py md:gap-sp-md border-b border-border">
      {media?.url && (
        <div className="relative h-element-md w-element-md shrink-0 overflow-hidden md:h-element-lg md:w-element-lg">
          <NextImage
            src={media.url}
            alt={media.alt || title}
            fill
            className="object-cover"
            sizes="100px"
          />
        </div>
      )}
      <div className="flex flex-col justify-center gap-1 md:gap-3">
        <h3 className="text-block-lg font-semibold text-foreground md:text-block-xl">{title}</h3>
        {description && (
          <p className="text-block-sm font-normal text-foreground md:text-block-base">{description}</p>
        )}
      </div>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="flex no-underline" {...newTabProps}>
        {content}
      </Link>
    )
  }

  return content
}
