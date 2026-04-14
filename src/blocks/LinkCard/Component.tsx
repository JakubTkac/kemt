import React from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import type { LinkCardBlock, Media } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { Icon } from '@/components/Icon'
import { getBlockVariant } from '@/utilities/blockStyles'

// Icon variant: main panel + icon panel (slightly darker/contrasting)
const iconPanelStyles: Record<string, { bg: string; icon: string }> = {
  dark: { bg: 'bg-dark-deep', icon: 'text-white' },
  primary: { bg: 'bg-primary/80', icon: 'text-primary-foreground' },
  primaryLight: { bg: 'bg-primary/40', icon: 'text-foreground' },
  secondary: { bg: 'bg-border', icon: 'text-foreground' },
  outline: { bg: 'bg-secondary', icon: 'text-foreground' },
  outlinePrimary: { bg: 'bg-secondary', icon: 'text-foreground' },
}

export const LinkCardBlockComponent: React.FC<LinkCardBlock & { locale?: string }> = ({
  title,
  description,
  image,
  icon,
  link,
  style = 'secondary',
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
  const v = getBlockVariant(style)
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  const isOutline = style === 'outline' || style === 'outlinePrimary'

  // Image variant: styled bg left, image right with hover arrow
  if (hasImage) {
    return (
      <Wrapper
        {...(wrapperProps as any)}
        className={`group flex w-full h-element-xl items-center overflow-hidden no-underline ${style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''}`}
      >
        <div className={`flex h-full flex-1 min-w-0 flex-col justify-between px-px py-py sm:px-px sm:py-py ${bgOnly || 'bg-card'}`}>
          <div className="flex flex-col gap-1">
            <span className={`text-block-sm font-semibold sm:text-block-lg ${v.title}`}>{title}</span>
            {description && (
              <span className={`line-clamp-2 text-block-xs sm:text-block-sm ${v.text} opacity-60`}>
                {description}
              </span>
            )}
          </div>
        </div>
        <div className="relative h-full w-1/5 shrink-0">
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

  // Icon variant: styled bg, icon panel on right
  const ip = iconPanelStyles[style as keyof typeof iconPanelStyles] || iconPanelStyles.secondary

  return (
    <Wrapper
      {...(wrapperProps as any)}
      className={`group flex w-full h-element-xl items-center overflow-hidden no-underline ${style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''}`}
    >
      <div className={`flex h-full flex-1 min-w-0 flex-col justify-between px-px py-py sm:px-px sm:py-py ${bgOnly || 'bg-card'}`}>
        <div className="flex flex-col gap-1">
          <span className={`text-block-sm font-semibold sm:text-block-lg ${v.title}`}>{title}</span>
          {description && (
            <span className={`line-clamp-2 text-block-xs sm:text-block-sm ${v.text} opacity-60`}>
              {description}
            </span>
          )}
        </div>
      </div>
      <div className={`flex h-full w-1/5 shrink-0 items-center justify-center ${ip.bg}`}>
        {icon ? (
          <Icon name={icon} className={`h-9 w-9 ${ip.icon}`} />
        ) : (
          <svg className={`h-9 w-9 ${ip.icon}`} viewBox="0 0 24 24" fill="none">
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
