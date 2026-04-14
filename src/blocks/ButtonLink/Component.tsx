import React from 'react'
import Link from 'next/link'
import type { ButtonLinkBlock as ButtonLinkBlockProps } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { cn } from '@/utilities/ui'

const styleClasses: Record<string, string> = {
  outline: 'border border-border bg-transparent text-foreground hover:bg-muted',
  primary: 'bg-primary text-primary-foreground hover:bg-primary/80 border-none',
  dark: 'bg-foreground text-background hover:bg-muted-foreground border-none',
}

const alignClasses: Record<string, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
}

export const ButtonLinkBlockComponent: React.FC<ButtonLinkBlockProps> = ({
  text,
  link,
  size = 'full',
  style = 'outline',
  align = 'left',
}) => {
  if (!text) return null

  const href =
    link?.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
      ? getCollectionUrl(link.reference.relationTo as LinkableCollection, link.reference.value.slug)
      : link?.url

  const newTabProps = link?.newTab ? { rel: 'noopener noreferrer', target: '_blank' as const } : {}
  const isFullWidth = size === 'full'
  const btnClass = cn(
    'items-center px-px py-py-sm no-underline transition-colors font-medium',
    styleClasses[style || 'outline'],
    isFullWidth ? 'flex w-full' : 'inline-flex',
  )

  const content = href ? (
    <Link href={href} className={btnClass} {...newTabProps}>
      {text}
    </Link>
  ) : (
    <span className={btnClass}>{text}</span>
  )

  return (
    <div className={cn('container mx-auto px-px-sm', !isFullWidth && 'flex', !isFullWidth && alignClasses[align || 'left'])}>
      {content}
    </div>
  )
}
