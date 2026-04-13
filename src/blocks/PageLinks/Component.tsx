import React from 'react'
import Link from 'next/link'
import type { PageLinksBlock as PageLinksBlockProps } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { Icon } from '@/components/Icon'

const sizeClasses = {
  xs: { padding: 'px-3 py-2', text: 'text-sm font-medium', icon: 'size-4', gap: 'gap-1.5' },
  small: { padding: 'px-4 py-3', text: 'text-base font-semibold', icon: 'size-4', gap: 'gap-2' },
  medium: { padding: 'px-5 py-4', text: 'text-lg font-semibold', icon: 'size-5', gap: 'gap-3' },
  large: { padding: 'px-6 py-6', text: 'text-xl font-semibold', icon: 'size-6', gap: 'gap-4' },
} as const

export const PageLinksBlockComponent: React.FC<PageLinksBlockProps> = ({ items, size }) => {
  if (!items || items.length === 0) return null

  const s = sizeClasses[(size as keyof typeof sizeClasses) || 'medium'] || sizeClasses.medium

  return (
    <div className="container mx-auto px-4">
      <div className={`flex flex-col ${s.gap}`}>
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
            <Link
              key={item.id || label}
              href={href}
              className={`group flex items-center justify-between border-l-4 border-primary bg-secondary ${s.padding} text-foreground no-underline transition-colors hover:bg-border`}
              {...newTabProps}
            >
              <h3 className={s.text}>{label}</h3>
              <Icon name={icon || 'link'} className={`${s.icon} shrink-0 transition-transform duration-500 group-hover:translate-x-1.5`} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
