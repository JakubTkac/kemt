import React from 'react'
import Link from 'next/link'
import type { ButtonLinkBlock as ButtonLinkBlockProps } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

export const ButtonLinkBlockComponent: React.FC<ButtonLinkBlockProps> = ({ text, link, size = 'full' }) => {
  if (!text) return null

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
      : link?.url

  const newTabProps = link?.newTab ? { rel: 'noopener noreferrer', target: '_blank' as const } : {}
  const widthClass = size === 'auto' ? 'inline-flex' : 'flex w-full'

  if (href) {
    return (
      <div className="container">
        <Link
          href={href}
          className={`${widthClass} items-center border border-border px-5 py-3 text-foreground no-underline transition-colors hover:bg-muted`}
          {...newTabProps}
        >
          {text}
        </Link>
      </div>
    )
  }

  return (
    <div className="container">
      <div className={`${widthClass} items-center border border-border px-5 py-3 text-foreground`}>
        {text}
      </div>
    </div>
  )
}
