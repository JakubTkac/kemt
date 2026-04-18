import React from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import type { ImageLinkBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaUrl } from '@/utilities/getMediaUrl'

// Heights from `element-*` tokens; lg uses element-2xl on both breakpoints (top of scale)
const imageLinkSizes: Record<string, string> = {
  xs: 'min-h-element md:min-h-element-xl', //   60 → 160
  sm: 'min-h-element-md md:min-h-element-xl', // 80 → 160
  md: 'min-h-element-md md:min-h-element-2xl', // 80 → 256
  lg: 'min-h-element-xl md:min-h-element-2xl', // 160 → 256
  // 'original' handled separately
}

export const ImageLinkBlockComponent: React.FC<ImageLinkBlock & { locale?: string }> = ({
  image,
  title,
  link,
  size: sizeProp,
}) => {
  if (!title) return null

  const media = image as Media | undefined
  const size = sizeProp ?? 'md'
  const isOriginal = size === 'original'

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(
          link.reference.relationTo as LinkableCollection,
          link.reference.value.slug,
        )
      : link?.url || undefined

  const newTabProps = link?.newTab
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {}

  const imageSrc = media?.url
    ? getMediaUrl(
        media.sizes?.large?.url || media.sizes?.xlarge?.url || media.url,
        media.updatedAt,
      )
    : undefined

  const heightClass = isOriginal ? '' : (imageLinkSizes[size] || imageLinkSizes.md)
  const focalX = media?.focalX ?? 50
  const focalY = media?.focalY ?? 50
  const naturalW = media?.width ?? 1600
  const naturalH = media?.height ?? 900
  // 'original' mode: wrapper takes image's aspect ratio so the absolutely-positioned title
  // still sits centered over a real, dynamic-height area instead of collapsing to 0.
  const wrapperStyle: React.CSSProperties | undefined = isOriginal
    ? { aspectRatio: `${naturalW} / ${naturalH}` }
    : undefined
  const sharedClassName = `group relative flex w-full cursor-pointer items-center justify-center overflow-hidden px-px-xl no-underline md:justify-between ${heightClass}`

  const children = (
    <>
      {/* Background image — always `fill` so the absolutely-positioned title overlays correctly */}
      {imageSrc && (
        <NextImage
          src={imageSrc}
          alt=""
          fill
          className="object-cover"
          style={{ objectPosition: `${focalX}% ${focalY}%` }}
          sizes="100vw"
          quality={75}
        />
      )}

      {/* Dark overlay — subtle darken on hover */}
      <div className="absolute inset-0 bg-black opacity-[0.47] transition-opacity duration-500 group-hover:opacity-[0.6]" />

      {/* Title — centered, nudges left slightly on hover via transform */}
      <h2 className="relative z-10 h-max w-full text-center text-block-sm font-semibold text-white transition-transform duration-500 md:text-4xl md:group-hover:-translate-x-4">
        {title}
      </h2>

      {/* Arrow — hidden on mobile, fades in on desktop hover */}
      <svg
        className="relative z-10 hidden shrink-0 text-white opacity-0 transition-opacity duration-500 md:block md:group-hover:opacity-100"
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M5 12H19M19 12L13 6M19 12L13 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  )

  if (href) {
    return (
      <Link href={href} {...newTabProps} className={sharedClassName} style={wrapperStyle}>
        {children}
      </Link>
    )
  }

  return (
    <div className={sharedClassName} style={wrapperStyle}>
      {children}
    </div>
  )
}
