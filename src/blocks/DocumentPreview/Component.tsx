import React from 'react'
import Image from 'next/image'
import type { DocumentPreviewBlock as DocumentPreviewBlockProps, Media } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { cn } from '@/utilities/ui'

const colClasses: Record<string, string> = {
  '2': 'grid-cols-1 sm:grid-cols-2',
  '3': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  '4': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

const PdfIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 80 100"
    className={cn('text-primary', className)}
  >
    <path
      d="M10,0 L55,0 L70,15 L70,100 L10,100 Z"
      className="fill-secondary stroke-secondary-foreground/20"
      strokeWidth="1"
    />
    <path
      d="M55,0 L55,15 L70,15"
      className="fill-secondary/80 stroke-secondary-foreground/20"
      strokeWidth="1"
    />
    <rect x="18" y="35" width="34" height="6" rx="1" className="fill-muted-foreground/40" />
    <rect x="18" y="47" width="28" height="6" rx="1" className="fill-muted-foreground/40" />
    <rect x="18" y="59" width="32" height="6" rx="1" className="fill-muted-foreground/40" />
    <text
      x="40"
      y="85"
      textAnchor="middle"
      fill="currentColor"
      fontSize="14"
      fontWeight="bold"
      fontFamily="sans-serif"
    >
      PDF
    </text>
  </svg>
)

export const DocumentPreviewBlockComponent: React.FC<DocumentPreviewBlockProps> = ({
  documents,
  columns,
}) => {
  if (!documents || documents.length === 0) return null

  const cols = columns || '3'

  return (
    <div className="container mx-auto px-px-sm">
      <div className={cn('grid gap-sp-lg', colClasses[cols])}>
        {documents.map((doc, index) => {
          const file = doc.file as Media | undefined
          const preview = doc.preview as Media | undefined

          if (!file?.url) return null

          const previewSrc = preview?.url
            ? getMediaUrl(preview.sizes?.medium?.url || preview.url, preview.updatedAt)
            : null

          const label = doc.label || file.filename || 'Document'

          return (
            <a
              key={doc.id || index}
              href={file.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-sp-xs"
            >
              <div className="w-full flex justify-center bg-transparent">
                {previewSrc ? (
                  <Image
                    src={previewSrc}
                    alt={label}
                    width={preview?.sizes?.medium?.width || preview?.width || 300}
                    height={preview?.sizes?.medium?.height || preview?.height || 420}
                    sizes="(min-width: 640px) 300px, 100vw"
                    className="h-auto w-full max-w-[300px] object-contain shadow-md transition-shadow group-hover:shadow-lg"
                  />
                ) : (
                  <PdfIcon className="h-auto w-full max-w-[200px]" />
                )}
              </div>
              {doc.label && (
                <span className="text-block-sm text-center text-foreground/70 group-hover:text-foreground transition-colors">
                  {label}
                </span>
              )}
            </a>
          )
        })}
      </div>
    </div>
  )
}
