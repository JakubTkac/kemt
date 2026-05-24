import React from 'react'
import Link from 'next/link'

import type { CallToActionBlock as CTABlockProps } from '@/payload-types'

import { toSlug } from '@/utilities/toSlug'
import { getButtonVariant } from '@/utilities/blockStyles'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { cn } from '@/utilities/ui'

export const CallToActionBlock: React.FC<CTABlockProps> = ({
  heading,
  description,
  links,
  accentColor,
}) => {
  if (!heading) return null

  const id = toSlug(heading)

  const accentBorders: Record<string, string> = {
    dark: 'border-dark',
    primary: 'border-primary',
    primaryLight: 'border-primary/40',
    secondary: 'border-secondary',
    outline: 'border-border',
    outlinePrimary: 'border-primary',
  }
  const hasAccent = accentColor && accentColor !== 'none'
  const borderClass = hasAccent ? accentBorders[accentColor] || 'border-primary' : ''

  return (
    <section aria-labelledby={id} className="container mx-auto px-px-sm">
      <div
        className={cn(
          'flex flex-col gap-sp-sm pb-section md:flex-row md:flex-wrap md:items-start md:justify-between border-b border-border',
          hasAccent &&
            !(
              (accentColor as string) === 'outline' || (accentColor as string) === 'outlinePrimary'
            ) &&
            `border-b-[length:var(--bar-lg)] ${borderClass}`,
          ((accentColor as string) === 'outline' || (accentColor as string) === 'outlinePrimary') &&
            `border-2 pt-section ${borderClass}`,
        )}
      >
        <div className="flex w-full flex-col gap-sp-md md:w-auto md:flex-1">
          <h2
            id={id}
            className={cn(
              'text-block-lg md:text-block-xl font-bold text-foreground scroll-mt-anchor-offset',
              hasAccent && `border-l-[length:var(--bar)] pl-accent-indent ${borderClass}`,
            )}
          >
            <a href={`#${id}`}>{heading}</a>
          </h2>
          {description && <p className="text-muted-foreground">{description}</p>}
        </div>
        {links && links.length > 0 && (
          <div className="flex w-full flex-col items-end gap-sp-sm md:h-auto md:w-auto">
            {links.map(({ link }, i) => {
              const href =
                link?.type === 'reference' &&
                typeof link.reference?.value === 'object' &&
                link.reference.value.slug
                  ? getCollectionUrl(
                      link.reference.relationTo as LinkableCollection,
                      link.reference.value.slug,
                    )
                  : link?.url
              if (!href) return null
              const newTabProps = link?.newTab
                ? { target: '_blank' as const, rel: 'noopener noreferrer' }
                : {}
              const isOutlineAppearance = link?.appearance === 'outline'
              const filledVariant =
                (accentColor as string) === 'outline' ||
                (accentColor as string) === 'outlinePrimary'
                  ? 'primary'
                  : hasAccent
                    ? accentColor
                    : 'primary'
              const btnStyle = isOutlineAppearance
                ? getButtonVariant('outline')
                : getButtonVariant(filledVariant)
              return (
                <Link
                  key={i}
                  href={href}
                  className={cn(
                    'inline-flex items-center justify-center rounded px-8 h-11 text-sm font-medium no-underline transition-colors',
                    btnStyle,
                  )}
                  {...newTabProps}
                >
                  {link?.label}
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
