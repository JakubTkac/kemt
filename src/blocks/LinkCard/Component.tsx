import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { LinkCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

export const LinkCardBlockComponent: React.FC<LinkCardBlock & { locale?: string }> = ({
  title,
  description,
  image,
  icon,
  link,
}) => {
  if (!title) return null

  const imageMedia = image as Media | undefined
  const iconMedia = icon as Media | undefined

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(
          link.reference.relationTo as LinkableCollection,
          link.reference.value.slug,
        )
      : link?.url || '#'

  const newTabProps = link?.newTab
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {}

  const hasImage = imageMedia?.url
  const hasIcon = iconMedia?.url

  return (
    <Link
      href={href}
      className="group flex max-h-40 items-center justify-between overflow-hidden no-underline"
      {...newTabProps}
    >
      {/* Text side */}
      <div
        className={`flex h-full w-full flex-col justify-between p-4 sm:p-5 ${
          hasImage ? 'bg-secondary' : 'bg-foreground'
        }`}
      >
        <div className="flex flex-col gap-1">
          <span
            className={`text-sm font-semibold sm:text-xl ${
              hasImage ? 'text-foreground' : 'text-background'
            }`}
          >
            {title}
          </span>
          {description && (
            <span
              className={`line-clamp-1 text-xs sm:text-sm ${
                hasImage ? 'text-muted-foreground' : 'text-muted-foreground'
              }`}
            >
              {description}
            </span>
          )}
        </div>
      </div>

      {/* Image/Icon side */}
      <div className="relative ml-auto h-40 min-w-40 shrink-0">
        {hasImage ? (
          <>
            <NextImage
              src={imageMedia.url!}
              alt={imageMedia.alt || title || ''}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 40vw, 200px"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black opacity-0 transition-all duration-500 group-hover:opacity-100">
              <svg
                className="h-10 w-10 -translate-x-5 text-background transition-transform duration-500 group-hover:translate-x-0"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path d="M14 6L20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </>
        ) : hasIcon ? (
          <>
            <div className="flex h-full w-full items-center justify-center bg-foreground">
              <NextImage
                src={iconMedia.url!}
                alt={iconMedia.alt || title || ''}
                width={36}
                height={36}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-black opacity-0 transition-all duration-500 group-hover:opacity-100">
              <svg
                className="h-10 w-10 -translate-x-5 text-background transition-transform duration-500 group-hover:translate-x-0"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path d="M14 6L20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-foreground">
            <svg
              className="h-10 w-10 -translate-x-5 text-background transition-transform duration-500 group-hover:translate-x-0"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path d="M14 6L20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        )}
      </div>
    </Link>
  )
}
