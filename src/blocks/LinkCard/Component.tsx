import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { LinkCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { Icon } from '@/components/Icon'

export const LinkCardBlockComponent: React.FC<LinkCardBlock & { locale?: string }> = ({
  title,
  description,
  image,
  icon,
  link,
}) => {
  if (!title) return null

  const imageMedia = image as Media | undefined

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
      : link?.url || undefined

  const newTabProps = link?.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  const hasImage = imageMedia?.url
  const Wrapper = href ? Link : 'div'
  const wrapperProps = href ? { href, ...newTabProps } : {}

  // Image variant: light bg left, image right with hover arrow
  if (hasImage) {
    return (
      <Wrapper
        {...(wrapperProps as any)}
        className="group flex h-element-xl items-center overflow-hidden no-underline"
      >
        <div className="flex h-full w-4/5 flex-col justify-between px-px py-py sm:px-px sm:py-py bg-secondary">
          <div className="flex flex-col gap-1">
            <span className="text-block-sm font-semibold text-foreground sm:text-block-lg">{title}</span>
            {description && (
              <span className="line-clamp-2 text-block-xs text-muted-foreground sm:text-block-sm">
                {description}
              </span>
            )}
          </div>
        </div>
        <div className="relative h-full min-w-element-xl shrink-0">
          <NextImage
            src={imageMedia.url!}
            alt={imageMedia.alt || title || ''}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 40vw, 200px"
          />
          <div className="absolute inset-0 hidden items-center justify-center bg-black opacity-0 transition-all duration-500 group-hover:opacity-100 sm:flex">
            <svg
              className="h-10 w-10 -translate-x-5 text-white transition-transform duration-500 group-hover:translate-x-0"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M14 6L20 12L14 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </Wrapper>
    )
  }

  // Icon variant: dark bg, white text, icon on right, NO hover animation
  return (
    <Wrapper
      {...(wrapperProps as any)}
      className="group flex h-element-xl items-center overflow-hidden no-underline"
    >
      <div className="flex h-full w-4/5 flex-col justify-between px-px py-py sm:px-px sm:py-py bg-dark">
        <div className="flex flex-col gap-1">
          <span className="text-block-sm font-semibold text-white sm:text-block-lg">{title}</span>
          {description && (
            <span className="line-clamp-2 text-block-xs text-white/60 sm:text-block-sm">
              {description}
            </span>
          )}
        </div>
      </div>
      <div className="flex h-full min-w-element-xl shrink-0 items-center justify-center bg-dark-deep">
        {icon ? (
          <Icon name={icon} className="h-9 w-9 text-white" />
        ) : (
          <svg className="h-9 w-9 text-white" viewBox="0 0 24 24" fill="none">
            <path
              d="M14 6L20 12L14 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </div>
    </Wrapper>
  )
}
