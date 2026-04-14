import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { FeatureCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaAlt } from '@/utilities/getMediaUrl'
import RichText from '@/components/RichText'

export const FeatureCardBlockComponent: React.FC<FeatureCardBlock & { locale?: string }> = ({
  image,
  content,
  enableLink,
  link,
}) => {
  const media = image as Media | undefined

  const href = enableLink
    ? link?.type === 'reference' &&
      typeof link.reference?.value === 'object' &&
      link.reference.value.slug
        ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
        : link?.url || undefined
    : undefined

  const newTabProps = link?.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  const cardContent = (
    <>
      {media?.url && (
        <div className="relative h-auto min-h-[250px] w-full overflow-hidden md:w-2/5">
          <NextImage
            src={media.url}
            alt={getMediaAlt(media)}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      )}
      <div className="flex h-auto grow flex-col justify-between gap-sp bg-secondary px-px py-py lg:px-px-lg lg:py-py-lg w-full">
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </>
  )

  return (
    <div className="container mx-auto px-px-sm">
      {href ? (
        <Link href={href} className="flex flex-col overflow-hidden md:flex-row md:min-h-[250px] no-underline" {...newTabProps}>
          {cardContent}
        </Link>
      ) : (
        <div className="flex flex-col overflow-hidden md:flex-row md:min-h-[250px]">
          {cardContent}
        </div>
      )}
    </div>
  )
}
