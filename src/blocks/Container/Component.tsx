import React from 'react'
import type { ContainerBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

const bgPresets: Record<string, string> = {
  dark: 'bg-[#1B2A4A]',
  gold: 'bg-primary',
  lightGold: 'bg-[#F5DFA0]',
  lightGray: 'bg-[#F0F0F0]',
  white: 'bg-white',
}

export const ContainerBlockComponent: React.FC<ContainerBlock> = ({
  backgroundColor,
  customBackgroundColor,
  content,
}) => {
  const presetClass = backgroundColor && bgPresets[backgroundColor]
  const isCustom = backgroundColor === 'custom' && customBackgroundColor

  return (
    <div
      className={cn('py-5', presetClass)}
      style={isCustom ? { backgroundColor: customBackgroundColor } : undefined}
    >
      <div className="container mx-auto px-4">
        {content && (
          <RichText data={content} enableGutter={false} enableProse={false} />
        )}
      </div>
    </div>
  )
}
