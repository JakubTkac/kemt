'use client'
import React from 'react'
import type { FileLinkBlock, Media } from '@/payload-types'
import { ArrowRight } from 'lucide-react'
import { useUiTranslations } from '@/providers/UiTranslationContext'

type Props = FileLinkBlock & { className?: string }

export const FileLinkBlockComponent: React.FC<Props> = ({
  file,
  label,
  fileInfo,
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
        className="inline-flex items-center gap-2 text-base text-[#111111] hover:underline"
      >
        <ArrowRight className="w-4 h-4 shrink-0" />
        <span>
          {displayLabel}
          {fileInfo && <span className="text-foreground/70"> ({fileInfo})</span>}
        </span>
      </a>
    </div>
  )
}
