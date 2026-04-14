import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { getBlockVariant, type BlockVariant } from '@/utilities/blockStyles'

type Props = {
  className?: string
  style?: string
  content?: DefaultTypedEditorState
}

const semanticStyles: Record<string, { border: string; bg: string; text: string }> = {
  info: { border: 'border-primary', bg: 'bg-primary/10', text: 'text-foreground' },
  warning: { border: 'border-warning', bg: 'bg-warning/15', text: 'text-foreground' },
  error: { border: 'border-error', bg: 'bg-error/15', text: 'text-foreground' },
  success: { border: 'border-success', bg: 'bg-success/15', text: 'text-foreground' },
}

const variantKeys = new Set(['dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary'])

export const BannerBlock: React.FC<Props> = ({ className, content, style = 'info' }) => {
  const isSemantic = !variantKeys.has(style)

  if (isSemantic) {
    const colors = semanticStyles[style] || semanticStyles.info
    return (
      <div
        className={cn(
          'block border-l-[length:var(--bar-xl)] px-px py-py',
          colors.border,
          colors.bg,
          className,
        )}
      >
        <div className={colors.text}>
          {content && <RichText data={content} enableGutter={false} enableProse={false} />}
        </div>
      </div>
    )
  }

  const v = getBlockVariant(style as BlockVariant)
  const bgOnly = v.bg.split(' ').filter(c => !c.startsWith('border')).join(' ')
  const isOutline = style === 'outline' || style === 'outlinePrimary'

  return (
    <div
      className={cn(
        'block border-l-[length:var(--bar-xl)] px-px py-py',
        v.accent,
        bgOnly || 'bg-surface',
        style === 'outline' && 'border-y-2 border-r-2 border-y-secondary border-r-secondary',
        style === 'outlinePrimary' && 'border-y-2 border-r-2 border-y-primary border-r-primary',
        className,
      )}
      style={v.linkStyle}
    >
      <div className={v.text}>
        {content && <RichText data={content} enableGutter={false} enableProse={false} />}
      </div>
    </div>
  )
}
