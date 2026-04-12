import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { FeatureCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

const tagLabels: Record<string, { en: string; sk: string }> = {
  new: { en: 'NEW', sk: 'NOVÉ' },
  recommended: { en: 'RECOMMENDED', sk: 'ODPORÚČANÉ' },
  popular: { en: 'POPULAR', sk: 'POPULÁRNE' },
  updated: { en: 'UPDATED', sk: 'AKTUALIZOVANÉ' },
}

export const FeatureCardBlockComponent: React.FC<FeatureCardBlock & { locale?: string }> = ({
  image,
  title,
  description,
  tag,
  customTag,
  enableLink,
  link,
  locale,
}) => {
  if (!title) return null

  const media = image as Media | undefined

  const href = enableLink
    ? link?.type === 'reference' &&
      typeof link.reference?.value === 'object' &&
      link.reference.value.slug
        ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
        : link?.url || undefined
    : undefined

  const tagText =
    tag === 'custom'
      ? customTag || undefined
      : tag && tag !== 'none'
        ? tagLabels[tag]?.[locale === 'en' ? 'en' : 'sk']
        : undefined

  const TitleContent = (
    <>
      {title}
      {tagText && (
        <span className="ml-3 inline-block rounded bg-secondary px-2 py-0.5 align-middle text-xs font-bold uppercase text-muted-foreground">
          {tagText}
        </span>
      )}
    </>
  )

  const newTabProps = link?.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  const cardContent = (
    <>
      {media?.url && (
        <div className="relative h-auto min-h-[250px] w-full overflow-hidden md:w-2/5">
          <NextImage
            src={media.url}
            alt={media.alt || title}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      )}
      <div className="flex h-auto grow flex-col justify-between gap-5 bg-secondary p-4 lg:p-8 w-full">
        <div className="flex grow flex-col gap-4">
          <h2 className="text-2xl font-bold text-foreground">
            {TitleContent}
          </h2>
          {description && (
            <p className="text-foreground">{description}</p>
          )}
        </div>
      </div>
    </>
  )

  return (
    <div className="container mx-auto px-4">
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
