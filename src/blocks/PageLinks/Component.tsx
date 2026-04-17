import React from 'react'
import Link from 'next/link'
import type { PageLinksBlock as PageLinksBlockProps, UiTranslation } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { Icon } from '@/components/Icon'
import { getBlockVariant } from '@/utilities/blockStyles'
import { getCachedGlobal } from '@/utilities/getGlobals'

const sizeClasses = {
  xs: {
    padding: 'px-3 py-2',
    text: 'text-block-sm font-medium',
    icon: 'size-icon-xs',
    gap: 'gap-sp-xs',
  },
  small: {
    padding: 'px-px py-py-xs',
    text: 'text-block-base font-semibold',
    icon: 'size-icon-xs',
    gap: 'gap-sp-xs',
  },
  medium: {
    padding: 'px-px py-py',
    text: 'text-block-md font-semibold',
    icon: 'size-icon-sm',
    gap: 'gap-sp-sm',
  },
  large: {
    padding: 'px-px-md py-py-md',
    text: 'text-block-lg font-semibold',
    icon: 'size-icon',
    gap: 'gap-sp',
  },
} as const

export const PageLinksBlockComponent: React.FC<PageLinksBlockProps & { locale?: string }> = async ({
  items,
  size,
  style = 'secondary',
  locale,
}) => {
  if (!items || items.length === 0) return null

  const s = sizeClasses[(size as keyof typeof sizeClasses) || 'medium'] || sizeClasses.medium
  const v = getBlockVariant(style)
  const bgOnly = v.bg
    .split(' ')
    .filter((c: string) => !c.startsWith('border'))
    .join(' ')
  const ui = (await getCachedGlobal('ui-translations', 0, locale as 'sk' | 'en' | undefined)()) as UiTranslation

  return (
    <nav aria-label={ui?.pageLinksAriaLabel || 'Page links'} className="container mx-auto px-px-sm">
      <ul className={`flex flex-col ${s.gap} list-none m-0 p-0`}>
        {items.map((item) => {
          const { label, icon = 'link', link } = item

          const href =
            link?.type === 'reference' &&
            typeof link.reference?.value === 'object' &&
            link.reference.value.slug
              ? getCollectionUrl(
                  link.reference.relationTo as LinkableCollection,
                  link.reference.value.slug,
                )
              : link?.url

          if (!href || !label) return null

          const newTabProps = link?.newTab
            ? { target: '_blank' as const, rel: 'noopener noreferrer' }
            : {}

          return (
            <li key={item.id || label}>
              <Link
                href={href}
                className={`group flex items-center justify-between border-l-[length:var(--bar)] ${v.accent} ${bgOnly || 'bg-surface'} ${s.padding} ${v.text} no-underline transition-opacity hover:opacity-85 ${style === 'outline' ? 'border-y border-r border-secondary' : style === 'outlinePrimary' ? 'border-y border-r border-primary' : ''}`}
                {...newTabProps}
              >
                <span className={s.text}>{label}</span>
                <Icon
                  name={icon || 'link'}
                  className={`${s.icon} shrink-0 transition-transform duration-500 group-hover:translate-x-1.5`}
                  aria-hidden="true"
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
