'use client'
import React from 'react'
import type { FileLinkBlock, Media } from '@/payload-types'
import { useUiTranslations } from '@/providers/UiTranslationContext'

type Props = FileLinkBlock & { className?: string }

const DocumentIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
    <path d="M14 2v6h6" />
    <line x1="16" x2="8" y1="13" y2="13" />
    <line x1="16" x2="8" y1="17" y2="17" />
    <line x1="10" x2="8" y1="9" y2="9" />
  </svg>
)

const ArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
)

const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
)

const ExternalLinkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
)

const iconMap = {
  document: DocumentIcon,
  arrow: ArrowIcon,
  download: DownloadIcon,
  externalLink: ExternalLinkIcon,
} as const

export const FileLinkBlockComponent: React.FC<Props> = ({
  file,
  label,
  fileInfo,
  icon,
  className,
}) => {
  const t = useUiTranslations()
  const media = file as Media | undefined
  if (!media?.url) return null

  const displayLabel = label || media.filename || t.downloadLabel || 'Stiahnuť'
  const Icon = iconMap[(icon as keyof typeof iconMap) || 'document'] || DocumentIcon

  return (
    <div className={className}>
      <a
        href={media.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-base text-foreground hover:underline"
      >
        <Icon className="w-5 h-5 shrink-0 text-primary" />
        <span>
          {displayLabel}
          {fileInfo && <span className="text-foreground/70"> ({fileInfo})</span>}
        </span>
      </a>
    </div>
  )
}
