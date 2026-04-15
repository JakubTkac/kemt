import React from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import type { ImageLinkBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { getMediaUrl } from '@/utilities/getMediaUrl'

export const ImageLinkBlockComponent: React.FC<ImageLinkBlock & { locale?: string }> = ({
  image,
  title,
  link,
}) => {
  if (!title) return null

  const media = image as Media | undefined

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

  const sharedClassName = "group relative flex min-h-[90px] w-full cursor-pointer items-center justify-center overflow-hidden px-px-xl no-underline md:min-h-[250px] md:justify-between"

  const children = (
    <>
      {/* Background image via next/image for optimization + caching */}
      {imageSrc && (
        <NextImage
          src={imageSrc}
          alt=""
          fill
          className="object-cover"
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
      <Link href={href} {...newTabProps} className={sharedClassName}>
        {children}
      </Link>
    )
  }

  return (
    <div className={sharedClassName}>
      {children}
    </div>
  )
}
