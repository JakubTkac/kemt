import React from 'react'
import type { IconCardBlock } from '@/payload-types'
import { Icon } from '@/components/Icon'
import RichText from '@/components/RichText'
import { getBlockVariant } from '@/utilities/blockStyles'

const iconPanelStyles: Record<string, { bg: string; icon: string; bar: string }> = {
  dark: { bg: 'bg-dark', icon: 'text-white', bar: 'bg-primary' },
  primary: { bg: 'bg-primary', icon: 'text-primary-foreground', bar: 'bg-dark' },
  primaryLight: { bg: 'bg-primary', icon: 'text-primary-foreground', bar: 'bg-dark' },
  secondary: { bg: 'bg-dark', icon: 'text-white', bar: 'bg-primary' },
  outline: { bg: 'bg-foreground', icon: 'text-background', bar: 'bg-primary' },
  outlinePrimary: { bg: 'bg-foreground', icon: 'text-background', bar: 'bg-primary' },
}

export const IconCardBlockComponent: React.FC<IconCardBlock & { locale?: string }> = ({
  icon,
  content,
  style = 'secondary',
}) => {
  const v = getBlockVariant(style)
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  const isOutline = style === 'outline' || style === 'outlinePrimary'
  const panel = iconPanelStyles[style as keyof typeof iconPanelStyles] || iconPanelStyles.secondary

  return (
    <div className={`flex h-full w-full items-stretch ${style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''}`}>
      {/* Icon area */}
      {icon && (
        <div className={`relative flex min-h-24 w-20 shrink-0 items-center justify-center sm:w-24 ${panel.bg}`}>
          <Icon name={icon} className={`h-7 w-7 ${panel.icon}`} />
          <div className={`absolute bottom-0 left-0 h-1 w-full ${panel.bar}`} />
        </div>
      )}

      {/* Text area */}
      <div className={`flex w-full items-center px-px-xs py-py-sm ${bgOnly || 'bg-card'} ${v.text}`} style={v.linkStyle}>
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
