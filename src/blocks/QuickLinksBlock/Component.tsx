'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { QuickLinksBlock as QuickLinksBlockType, Media } from '@/payload-types'
import { ArrowRight } from 'lucide-react'
import { getBlockVariant } from '@/utilities/blockStyles'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

export const QuickLinksBlock: React.FC<QuickLinksBlockType & { locale?: string }> = ({
  title,
  link,
  variant,
  image,
  description,
  style = 'secondary',
}) => {
  if (!title) return null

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

    return (
      <Link
        href={href}
        {...newTabProps}
        className={`group relative flex flex-col overflow-hidden h-full min-h-[200px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${bgOnly || 'bg-card'} ${v.text} ${style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''}`}
      >
        <div className="px-px-md py-py-md">
          <h3 className={`text-block-lg lg:text-block-xl font-bold leading-tight mb-sp-xs ${v.title}`}>
            {title}
          </h3>
          {description && (
            <p className="text-block-sm opacity-60 leading-relaxed">{description}</p>
          )}
        </div>

        <span
          className={`absolute bottom-0 left-0 inline-flex items-center justify-center w-10 h-10 transition-opacity duration-200 group-hover:opacity-0 ${v.footer.split(' ').slice(0, 1).join('')}`}
          aria-hidden="true"
        >
          <ArrowRight className={`w-5 h-5 ${v.footer.split(' ').slice(1).join(' ')}`} />
        </span>

        <div className={`absolute bottom-0 left-0 right-0 flex items-center justify-between px-px-md py-py-xs -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0 ${v.footer}`}>
          <span className="text-block-sm font-bold">{title}</span>
          <ArrowRight className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
        </div>
      </Link>
    )
  }

  // Image variant (default)
  const media = image as Media | undefined

  return (
    <Link
      href={href}
      {...newTabProps}
      className="group relative block h-[130px] overflow-hidden sm:h-[160px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      {media?.url ? (
        <Image
          src={media.url}
          alt={media.alt || title || ''}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ) : (
        <div className="absolute inset-0 bg-muted" />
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
