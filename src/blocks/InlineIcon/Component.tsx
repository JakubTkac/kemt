import React from 'react'
import type { InlineIconBlock } from '@/payload-types'
import { Icon } from '@/components/Icon'
import { cn } from '@/utilities/ui'

const sizeMap = { sm: 16, md: 24, lg: 32, xl: 48 } as const
const colorMap = {
  primary: 'text-primary',
  dark: 'text-foreground',
  muted: 'text-muted-foreground',
  inherit: '',
} as const

export const InlineIconComponent: React.FC<InlineIconBlock> = ({
  icon,
  size = 'md',
  color = 'primary',
}) => {
  if (!icon) return null

  return (
    <span
      className={cn(
        'inline-flex items-center align-middle',
        colorMap[color as keyof typeof colorMap] || '',
      )}
    >
      <Icon name={icon} size={sizeMap[size as keyof typeof sizeMap] || 24} />
    </span>
  )
}
