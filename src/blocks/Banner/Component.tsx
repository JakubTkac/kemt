import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

type Props = {
  className?: string
  style?: 'info' | 'warning' | 'error' | 'success'
  content?: DefaultTypedEditorState
}

const styleClasses: Record<string, { border: string; bg: string }> = {
  info: { border: 'border-primary', bg: 'bg-primary/10' },
  warning: { border: 'border-warning', bg: 'bg-warning/10' },
  error: { border: 'border-error', bg: 'bg-error/10' },
  success: { border: 'border-success', bg: 'bg-success/10' },
}

export const BannerBlock: React.FC<Props> = ({ className, content, style = 'info' }) => {
  const colors = styleClasses[style] || styleClasses.info

  return (
    <div
      className={cn(
        'block border-l-8 px-5 py-4',
        colors.border,
        colors.bg,
        className,
      )}
    >
      <div className="font-semibold italic text-foreground">
        {content && <RichText data={content} enableGutter={false} enableProse={false} />}
      </div>
    </div>
  )
}
