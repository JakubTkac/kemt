import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { FeatureCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaAlt } from '@/utilities/getMediaUrl'
import RichText from '@/components/RichText'
import { getBlockVariant } from '@/utilities/blockStyles'

export const FeatureCardBlockComponent: React.FC<FeatureCardBlock & { locale?: string }> = ({
  image,
  content,
  enableLink,
  link,
  style = 'secondary',
  imagePosition = 'left',
}) => {
  const media = image as Media | undefined
  const v = getBlockVariant(style)
  const bgOnly = v.bg
    .split(' ')
    .filter((c: string) => !c.startsWith('border'))
    .join(' ')
  const isOutline = style === 'outline' || style === 'outlinePrimary'
  const isRight = imagePosition === 'right'

  const href = enableLink
    ? link?.type === 'reference' &&
      typeof link.reference?.value === 'object' &&
      link.reference.value.slug
      ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
      : link?.url || undefined
    : undefined

  const newTabProps = link?.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  const imageBlock = media?.url ? (
    <div
      className={`relative h-auto min-h-[250px] w-full overflow-hidden md:w-2/5 ${isRight ? 'md:order-last' : ''}`}
    >
      <NextImage
        src={media.url}
        alt={getMediaAlt(media)}
        fill
        className="object-cover object-center"
        sizes="(max-width: 768px) 100vw, 40vw"
      />
    </div>
  ) : null

  const contentBlock = (
    <div
      className={`flex h-auto grow flex-col justify-between gap-sp px-px py-py lg:px-px-lg lg:py-py-lg w-full ${bgOnly || 'bg-card'} ${v.text}`}
      style={v.linkStyle}
    >
      {content && <RichText data={content} enableGutter={false} enableProse={false} />}
    </div>
  )

  const wrapperClass = `flex flex-col overflow-hidden md:flex-row md:min-h-[250px] no-underline ${style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''}`

  return (
    <div className="container mx-auto px-px-sm">
      {href ? (
        <Link href={href} className={wrapperClass} {...newTabProps}>
          {imageBlock}
          {contentBlock}
        </Link>
      ) : (
        <div className={wrapperClass}>
          {imageBlock}
          {contentBlock}
        </div>
      )}
    </div>
  )
}
