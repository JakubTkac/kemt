import React from 'react'
import type { IconBlockBlock } from '@/payload-types'
import { Icon } from '@/components/Icon'
import { getBlockVariant } from '@/utilities/blockStyles'

const shapes = {
  none: null,
  circle: 'rounded-full',
  square: '',
  rounded: 'rounded-lg',
  diamond: 'rotate-45',
  hexagon: 'clip-path-hexagon',
}

const containers: Record<string, string> = {
  xs: 'h-element-xs w-element-xs',
  sm: 'h-element-sm w-element-sm',
  default: 'h-element w-element',
  md: 'h-element-md w-element-md',
  lg: 'h-element-lg w-element-lg',
  xl: 'h-element-xl w-element-xl',
}

export const IconBlockComponent: React.FC<IconBlockBlock & { locale?: string }> = ({
  icon,
  style = 'primary',
  shape = 'circle',
  size = 'default',
}) => {
  if (!icon) return null

  const v = getBlockVariant(style)
  const sh = shapes[shape as keyof typeof shapes]
  const container = containers[size as string] || containers.default

  // No shape — bare icon, just colored by variant
  if (sh === null) {
    return <Icon name={icon} className={`${v.iconColor} ${container}`} />
  }

  const isDiamond = shape === 'diamond'

  return (
    <div className={`flex ${container} items-center justify-center ${sh} ${v.bg}`}>
      <Icon name={icon} className={`${v.iconColor} w-[45%] h-[45%] ${isDiamond ? '-rotate-45' : ''}`} />
    </div>
  )
}
