import React from 'react'
import type { HeadingBlock } from '@/payload-types'
import { cn } from '@/utilities/ui'
import * as Separator from '@radix-ui/react-separator'

const levelStyles: Record<string, string> = {
  h1: 'text-4xl lg:text-5xl font-bold tracking-tight',
  h2: 'text-3xl lg:text-4xl font-bold tracking-tight',
  h3: 'text-2xl lg:text-3xl font-semibold',
  h4: 'text-xl lg:text-2xl font-semibold',
  h5: 'text-lg lg:text-xl font-medium',
  h6: 'text-base lg:text-lg font-medium',
}

const alignmentStyles: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

const accentAlignmentStyles: Record<string, string> = {
  left: 'mr-auto',
  center: 'mx-auto',
  right: 'ml-auto',
}

export const HeadingBlockComponent: React.FC<HeadingBlock> = ({
  text,
  level,
  alignment,
  accentLine,
}) => {
  if (!text) return null

  const Tag = (level ?? 'h2') as React.ElementType

  return (
    <div className={cn('container mx-auto px-4', alignmentStyles[alignment ?? 'left'])}>
      <Tag className={cn(levelStyles[level ?? 'h2'], 'text-foreground')}>{text}</Tag>
      {accentLine && (
        <Separator.Root
          decorative
          className={cn('w-16 h-1 bg-primary mt-4', accentAlignmentStyles[alignment ?? 'left'])}
        />
      )}
    </div>
  )
}
