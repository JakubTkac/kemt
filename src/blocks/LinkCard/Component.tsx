import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { LinkCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { Icon } from '@/components/Icon'
import { getBlockVariant } from '@/utilities/blockStyles'
import { getMediaUrl } from '@/utilities/getMediaUrl'

// Icon variant: main panel + icon panel (slightly darker/contrasting)
const iconPanelStyles: Record<string, { bg: string; icon: string }> = {
  dark: { bg: 'bg-dark-deep', icon: 'text-white' },
  primary: { bg: 'bg-primary/80', icon: 'text-primary-foreground' },
  primaryLight: { bg: 'bg-primary/40', icon: 'text-foreground' },
  secondary: { bg: 'bg-border', icon: 'text-foreground' },
  outline: { bg: 'bg-secondary', icon: 'text-foreground' },
  outlinePrimary: { bg: 'bg-secondary', icon: 'text-foreground' },
}

// `min-h-` (not `h-`) so wrapped titles/descriptions can grow the card instead of clipping
const linkCardSizes: Record<string, { row: string; title: string; desc: string; icon: string }> = {
  xs: { row: 'min-h-element-md', title: 'text-block-xs font-semibold sm:text-block-sm', desc: 'text-block-xs', icon: 'size-icon-sm' },
  sm: { row: 'min-h-element-lg', title: 'text-block-sm font-semibold sm:text-block-base', desc: 'text-block-xs sm:text-block-sm', icon: 'size-icon' },
  md: { row: 'min-h-element-xl', title: 'text-block-sm font-semibold sm:text-block-lg', desc: 'text-block-xs sm:text-block-sm', icon: 'size-icon-lg' },
  lg: { row: 'min-h-element-2xl', title: 'text-block-base font-semibold sm:text-block-xl', desc: 'text-block-sm sm:text-block-base', icon: 'size-element-xs' },
}

export const LinkCardBlockComponent: React.FC<LinkCardBlock & { locale?: string }> = ({
  title,
  description,
  image,
  icon,
  link,
  style = 'secondary',
  size: sizeProp,
}) => {
  if (!title) return null

  const imageMedia = image as Media | undefined
  const size = sizeProp ?? 'md'
  const s = linkCardSizes[(size as keyof typeof linkCardSizes)] || linkCardSizes.md

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
      : link?.url || undefined

  const newTabProps = link?.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  const hasImage = imageMedia?.url
  const v = getBlockVariant(style)
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  const outlineClass = style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''
  // `items-stretch` (not `items-center`) so the image/icon panel can use `h-full` and fill
  // the wrapper's actual height — works with both `h-` and `min-h-` parents.
  const wrapperClass = `group flex w-full ${s.row} items-stretch overflow-hidden no-underline ${outlineClass}`

  // Image variant: styled bg left, image right with hover arrow
  if (hasImage) {
    const imageChildren = (
      <>
        <div className={`flex flex-1 min-w-0 flex-col justify-center px-px py-py sm:px-px sm:py-py ${bgOnly || 'bg-card'}`}>
          <div className="flex flex-col gap-1">
            <h3 className={`m-0 ${s.title} ${v.title}`}>{title}</h3>
            {description && (
              <span className={`line-clamp-2 ${s.desc} ${v.text} opacity-60`}>
                {description}
              </span>
            )}
          </div>
        </div>
        <div className="relative w-1/5 shrink-0">
          <NextImage
            src={getMediaUrl(imageMedia.url, imageMedia.updatedAt)}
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
              aria-hidden="true"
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
      </>
    )

    if (href) {
      return <Link href={href} {...newTabProps} className={wrapperClass}>{imageChildren}</Link>
    }
    return <div className={wrapperClass}>{imageChildren}</div>
  }

  // Icon variant: styled bg, icon panel on right
  const ip = iconPanelStyles[style as keyof typeof iconPanelStyles] || iconPanelStyles.secondary

  const iconChildren = (
    <>
      <div className={`flex flex-1 min-w-0 flex-col justify-center px-px py-py sm:px-px sm:py-py ${bgOnly || 'bg-card'}`}>
        <div className="flex flex-col gap-1">
          <h3 className={`m-0 ${s.title} ${v.title}`}>{title}</h3>
          {description && (
            <span className={`line-clamp-2 ${s.desc} ${v.text} opacity-60`}>
              {description}
            </span>
          )}
        </div>
      </div>
      <div className={`relative flex w-1/5 shrink-0 items-center justify-center overflow-hidden ${ip.bg}`}>
        {icon ? (
          <Icon
            name={icon}
            className={`${s.icon} transition-transform duration-300 ease-out group-hover:scale-110 ${ip.icon}`}
          />
        ) : (
          <svg
            className={`${s.icon} transition-transform duration-300 ease-out group-hover:translate-x-1 ${ip.icon}`}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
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
        )}
      </div>
    </>
  )

  if (href) {
    return <Link href={href} {...newTabProps} className={wrapperClass}>{iconChildren}</Link>
  }
  return <div className={wrapperClass}>{iconChildren}</div>
}
