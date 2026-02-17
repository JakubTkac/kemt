'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React from 'react'

import { Media } from '@/components/Media'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

import type { Media as MediaType } from '@/payload-types'

export type CardDocData = {
  slug?: string
  title?: string
  category?: { title: string; [key: string]: unknown } | string | number | null
  meta?: {
    title?: string | null
    description?: string | null
    image?: MediaType | number | null
  }
}

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardDocData
  relationTo?: LinkableCollection
  showCategory?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo = 'articles', showCategory, title: titleFromProps } = props

  const { slug, category, meta, title } = doc || {}
  const { description, image: metaImage } = meta || {}

  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ')
  const href = getCollectionUrl(relationTo, slug || '')

  const categoryTitle =
    showCategory && category && typeof category === 'object' ? category.title : null

  return (
    <article
      className={cn(
        'border border-border rounded-lg overflow-hidden bg-card hover:cursor-pointer',
        className,
      )}
      ref={card.ref}
    >
      <div className="relative w-full">
        {!metaImage && <div className="">No image</div>}
        {metaImage && typeof metaImage !== 'string' && <Media resource={metaImage} size="33vw" />}
      </div>
      <div className="p-4">
        {categoryTitle && <div className="uppercase text-sm mb-4">{categoryTitle}</div>}
        {titleToUse && (
          <div className="prose">
            <h3>
              <Link className="not-prose" href={href} ref={link.ref}>
                {titleToUse}
              </Link>
            </h3>
          </div>
        )}
        {description && (
          <div className="mt-2">
            <p>{sanitizedDescription}</p>
          </div>
        )}
      </div>
    </article>
  )
}
