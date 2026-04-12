import React from 'react'
import Link from 'next/link'
import type { PageLinksBlock as PageLinksBlockProps } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

const ArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
)

const ExternalLinkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
)

const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
)

const ChevronIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
)

const iconMap = {
  arrow: ArrowIcon,
  externalLink: ExternalLinkIcon,
  download: DownloadIcon,
  chevron: ChevronIcon,
} as const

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
          const { label, icon = 'arrow', link } = item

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

          const Icon = iconMap[icon as keyof typeof iconMap] || ArrowIcon
          const newTabProps = link?.newTab
            ? { target: '_blank' as const, rel: 'noopener noreferrer' }
            : {}

          return (
            <Link
              key={item.id || label}
              href={href}
              className={`group flex items-center justify-between border-l-4 border-primary bg-[#F3F3F3] ${s.padding} text-foreground no-underline transition-colors hover:bg-[#E8E8E8]`}
              {...newTabProps}
            >
              <h3 className={s.text}>{label}</h3>
              <Icon className={`${s.icon} shrink-0 transition-transform duration-500 group-hover:translate-x-1.5`} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
