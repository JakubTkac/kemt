'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { QuickLinksBlock as QuickLinksBlockType, Media } from '@/payload-types'
import { ArrowRight } from 'lucide-react'
import { getBlockVariant } from '@/utilities/blockStyles'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaUrl } from '@/utilities/getMediaUrl'

// Image variant: fixed-height wrappers (image cropped via object-cover); heights from `element-*` tokens
const imageSizeClasses: Record<string, string> = {
  xs: 'h-element-md sm:h-element-lg', //  80 → 100
  sm: 'h-element-lg sm:h-element-xl', // 100 → 160
  md: 'h-element-xl sm:h-element-2xl', // 160 → 256
  lg: 'h-element-2xl', //              // 256 (top of element scale)
  // 'original' handled separately
}

// Text variant: card min-height + padding scale (all tokens from tailwind config)
const textSizeClasses: Record<string, { minH: string; padX: string; padY: string; title: string; desc: string }> = {
  xs: { minH: 'min-h-element-xl', padX: 'px-px-sm', padY: 'py-py-sm', title: 'text-block-base lg:text-block-lg font-bold', desc: 'text-block-xs' },
  sm: { minH: 'min-h-element-xl', padX: 'px-px', padY: 'py-py', title: 'text-block-base lg:text-block-lg font-bold', desc: 'text-block-sm' },
  md: { minH: 'min-h-element-2xl', padX: 'px-px-md', padY: 'py-py-md', title: 'text-block-lg lg:text-block-xl font-bold', desc: 'text-block-sm' },
  lg: { minH: 'min-h-element-2xl', padX: 'px-px-lg', padY: 'py-py-lg', title: 'text-block-xl lg:text-block-2xl font-bold', desc: 'text-block-base' },
}

export const QuickLinksBlock: React.FC<QuickLinksBlockType & { locale?: string }> = ({
  title,
  link,
  variant,
  image,
  description,
  style = 'secondary',
  size: sizeProp,
}) => {
  if (!title) return null
  const size = sizeProp ?? 'original'

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
      : link?.url || undefined

  if (!href) return null

  const newTabProps = link?.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  if (variant === 'text') {
    const v = getBlockVariant(style)
    const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
    const ts = textSizeClasses[size === 'original' ? 'md' : size] || textSizeClasses.md

    return (
      <Link
        href={href}
        {...newTabProps}
        className={`group relative flex flex-col overflow-hidden h-full ${ts.minH} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${bgOnly || 'bg-card'} ${v.text} ${style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''}`}
      >
        <div className={`${ts.padX} ${ts.padY}`}>
          <h3 className={`${ts.title} leading-tight mb-sp-xs ${v.title}`}>
            {title}
          </h3>
          {description && (
            <p className={`${ts.desc} opacity-60 leading-relaxed`}>{description}</p>
          )}
        </div>

        <span
          className={`absolute bottom-0 left-0 inline-flex items-center justify-center w-10 h-10 transition-opacity duration-200 group-hover:opacity-0 ${v.footer.split(' ').slice(0, 1).join('')}`}
          aria-hidden="true"
        >
          <ArrowRight className={`w-5 h-5 ${v.footer.split(' ').slice(1).join(' ')}`} />
        </span>

        <div className={`absolute bottom-0 left-0 right-0 h-10 flex items-center justify-between px-px-md -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0 ${v.footer}`}>
          <span className="text-block-sm font-bold">{title}</span>
          <ArrowRight className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
        </div>
      </Link>
    )
  }

  // Image variant — 'original' lets image dictate height, otherwise fixed height with focal-point crop
  const media = image as Media | undefined
  const w = media?.width ?? 800
  const h = media?.height ?? 600
  const isOriginal = size === 'original' || !imageSizeClasses[size]
  const heightClass = isOriginal ? '' : imageSizeClasses[size]
  const focalX = media?.focalX ?? 50
  const focalY = media?.focalY ?? 50

  return (
    <Link
      href={href}
      {...newTabProps}
      className={`group relative block w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${heightClass}`}
    >
      {media?.url ? (
        <Image
          src={getMediaUrl(media.url, media.updatedAt)}
          alt={media.alt || title || ''}
          width={w}
          height={h}
          className={
            isOriginal
              ? 'block w-full h-auto group-hover:scale-105 transition-transform duration-300'
              : 'block w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
          }
          style={isOriginal ? undefined : { objectPosition: `${focalX}% ${focalY}%` }}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ) : (
        <div className="aspect-[4/3] bg-muted" />
      )}

      <div className="absolute top-0 left-0 flex items-stretch">
        <span className="bg-primary-foreground/90 text-surface px-px-sm py-py-xs text-block-sm font-bold leading-snug">
          {title}
        </span>
        <span
          className="bg-primary flex items-center justify-center w-10 transition-transform duration-300 ease-out group-hover:translate-x-2"
          aria-hidden="true"
        >
          <ArrowRight className="w-4 h-4 text-primary-foreground" />
        </span>
      </div>
    </Link>
  )
}
