import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { CompactCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaUrl } from '@/utilities/getMediaUrl'

// `sizes` string mirrors the rendered px width per breakpoint so Next.js picks a properly scaled srcset variant
const compactSizes: Record<string, { img: string; title: string; desc: string; sizes: string }> = {
  xs: {
    img: 'h-element-sm w-element-sm',
    title: 'text-block-sm font-semibold md:text-block-base',
    desc: 'text-block-xs',
    sizes: '56px',
  },
  sm: {
    img: 'h-element w-element md:h-element-md md:w-element-md',
    title: 'text-block-base font-semibold md:text-block-lg',
    desc: 'text-block-xs md:text-block-sm',
    sizes: '(min-width: 768px) 80px, 60px',
  },
  md: {
    img: 'h-element-md w-element-md md:h-element-lg md:w-element-lg',
    title: 'text-block-lg font-semibold md:text-block-xl',
    desc: 'text-block-sm md:text-block-base',
    sizes: '(min-width: 768px) 100px, 80px',
  },
  lg: {
    img: 'h-element-lg w-element-lg md:h-element-xl md:w-element-xl',
    title: 'text-block-xl font-semibold md:text-block-2xl',
    desc: 'text-block-base md:text-block-lg',
    sizes: '(min-width: 768px) 160px, 100px',
  },
  // 'original' — image is height-capped to element-xl (160px), width auto-scales
  original: {
    img: '',
    title: 'text-block-lg font-semibold md:text-block-xl',
    desc: 'text-block-sm md:text-block-base',
    sizes: '160px',
  },
}

export const CompactCardBlockComponent: React.FC<CompactCardBlock & { locale?: string }> = ({
  image,
  title,
  description,
  link,
  size: sizeProp,
}) => {
  if (!title) return null

  const media = image as Media | undefined
  const size = sizeProp ?? 'md'
  const s = compactSizes[(size as keyof typeof compactSizes)] || compactSizes.md
  const isOriginal = size === 'original'
  const focalX = media?.focalX ?? 50
  const focalY = media?.focalY ?? 50

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
      : link?.url || undefined

  const newTabProps = link?.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  const content = (
    <div className="flex items-center gap-sp-xs py-py md:gap-sp-md border-b border-border transition-colors duration-200 group-hover:border-primary">
      {media?.url &&
        (isOriginal ? (
          // Natural size — image height dictates row height (capped to a sensible max so the row stays compact)
          <NextImage
            src={getMediaUrl(media.url, media.updatedAt)}
            alt={media.alt || title}
            width={media.width || 200}
            height={media.height || 200}
            className="block h-auto w-auto max-h-element-xl shrink-0 object-contain transition-transform duration-300 ease-out group-hover:scale-105"
            sizes={s.sizes}
          />
        ) : (
          <div className={`relative ${s.img} shrink-0 overflow-hidden`}>
            <NextImage
              src={getMediaUrl(media.url, media.updatedAt)}
              alt={media.alt || title}
              fill
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              style={{ objectPosition: `${focalX}% ${focalY}%` }}
              sizes={s.sizes}
            />
          </div>
        ))}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 md:gap-3">
        <h3 className={`${s.title} break-words text-foreground transition-colors duration-200 group-hover:text-primary`}>
          {title}
        </h3>
        {description && (
          <p className={`${s.desc} break-words font-normal text-foreground`}>{description}</p>
        )}
      </div>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="group flex no-underline" {...newTabProps}>
        {content}
      </Link>
    )
  }

  return content
}
