'use client'
import React from 'react'
import type { FileLinkBlock, Media } from '@/payload-types'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { Icon } from '@/components/Icon'
import { getBlockVariant } from '@/utilities/blockStyles'

type Props = FileLinkBlock & { className?: string }

export const FileLinkBlockComponent: React.FC<Props> = ({
  file,
  label,
  fileInfo,
  icon,
  iconColor = 'primary',
  className,
}) => {
  const t = useUiTranslations()
  const media = file as Media | undefined
  if (!media?.url) return null

  const displayLabel = label || media.filename || t.downloadLabel || 'Stiahnuť'

  return (
    <div className={className}>
      <a
        href={media.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-block-base text-foreground hover:underline"
      >
        <Icon
          name={icon || 'file'}
          className={`w-5 h-5 shrink-0 ${getBlockVariant(iconColor).iconColor}`}
        />
        <span>
          {displayLabel}
          {fileInfo && <span className="text-foreground/70"> ({fileInfo})</span>}
        </span>
      </a>
    </div>
  )
}
