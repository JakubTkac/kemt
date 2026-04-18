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

// Panel sizes use the project's `element-*` spacing tokens; icons use `size-icon-*` tokens.
// (Bar height is a 1-2px visual accent — no design token exists for that, kept as raw utility.)
const iconCardSizes: Record<string, { panel: string; icon: string; bar: string; pad: string }> = {
  xs: { panel: 'min-h-element-sm w-element-sm', icon: 'size-icon-xs', bar: 'h-0.5', pad: 'px-px-xs py-py-xs' },
  sm: { panel: 'min-h-element w-element', icon: 'size-icon-sm', bar: 'h-0.5', pad: 'px-px-xs py-py-xs' },
  md: { panel: 'min-h-element-md w-element-md', icon: 'size-icon', bar: 'h-1', pad: 'px-px-xs py-py-sm' },
  lg: { panel: 'min-h-element-lg w-element-lg', icon: 'size-icon-lg', bar: 'h-1', pad: 'px-px py-py' },
}

export const IconCardBlockComponent: React.FC<IconCardBlock & { locale?: string }> = ({
  icon,
  content,
  style = 'secondary',
  size: sizeProp,
}) => {
  const size = sizeProp ?? 'md'
  const v = getBlockVariant(style)
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  const panel = iconPanelStyles[style as keyof typeof iconPanelStyles] || iconPanelStyles.secondary
  const s = iconCardSizes[(size as keyof typeof iconCardSizes)] || iconCardSizes.md

  return (
    <div className={`flex h-full w-full items-stretch ${style === 'outline' ? 'border-2 border-secondary' : style === 'outlinePrimary' ? 'border-2 border-primary' : ''}`}>
      {/* Icon area */}
      {icon && (
        <div className={`relative flex shrink-0 items-center justify-center ${s.panel} ${panel.bg}`}>
          <Icon name={icon} className={`${s.icon} ${panel.icon}`} />
          <div className={`absolute bottom-0 left-0 ${s.bar} w-full ${panel.bar}`} />
        </div>
      )}

      {/* Text area */}
      <div className={`flex w-full items-center ${s.pad} ${bgOnly || 'bg-card'} ${v.text}`} style={v.linkStyle}>
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
