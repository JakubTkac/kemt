import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { FeatureCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaAlt, getMediaUrl } from '@/utilities/getMediaUrl'
import RichText from '@/components/RichText'
import { getBlockVariant } from '@/utilities/blockStyles'

// All values resolve through tailwind config tokens (`element-*`, `px-*`, `py-*`).
// `minH` applies to ALL breakpoints (image div needs height even on mobile so `fill` works).
const featureSizes: Record<string, { minH: string; pad: string }> = {
  xs: { minH: 'min-h-element-xl', pad: 'px-px-sm py-py-sm lg:px-px lg:py-py' }, // 160
  sm: { minH: 'min-h-element-xl', pad: 'px-px py-py lg:px-px-md lg:py-py-md' }, // 160
  md: { minH: 'min-h-element-xl md:min-h-element-2xl', pad: 'px-px py-py lg:px-px-lg lg:py-py-lg' }, // 160 → 256
  lg: { minH: 'min-h-element-2xl', pad: 'px-px-lg py-py-lg lg:px-px-xl lg:py-py-xl' }, // 256
}

export const FeatureCardBlockComponent: React.FC<FeatureCardBlock & { locale?: string }> = ({
  image,
  content,
  enableLink,
  link,
  style = 'secondary',
  imagePosition = 'left',
  size: sizeProp,
}) => {
  const media = image as Media | undefined
  const size = sizeProp ?? 'md'
  const v = getBlockVariant(style)
  const bgOnly = v.bg
    .split(' ')
    .filter((c: string) => !c.startsWith('border'))
    .join(' ')
  const isRight = imagePosition === 'right'
  const s = featureSizes[(size as keyof typeof featureSizes)] || featureSizes.md
  const focalX = media?.focalX ?? 50
  const focalY = media?.focalY ?? 50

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
      className={`relative h-auto w-full overflow-hidden ${s.minH} md:w-2/5 ${isRight ? 'md:order-last' : ''}`}
    >
      <NextImage
        src={getMediaUrl(media.url, media.updatedAt)}
        alt={getMediaAlt(media)}
        fill
        className="object-cover"
        style={{ objectPosition: `${focalX}% ${focalY}%` }}
        sizes="(max-width: 768px) 100vw, 40vw"
      />
    </div>
  ) : null

  const contentBlock = (
    <div
      className={`flex h-auto grow flex-col justify-between gap-sp w-full ${s.pad} ${bgOnly || 'bg-card'} ${v.text}`}
      style={v.linkStyle}
    >
      {content && <RichText data={content} enableGutter={false} enableProse={false} />}
    </div>
  )

  const wrapperClass = `flex flex-col overflow-hidden md:flex-row ${s.minH} no-underline ${style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''}`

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
