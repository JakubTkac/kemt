'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { CollapsibleBlock } from '@/payload-types'
import RichText from '@/components/RichText'

type Props = CollapsibleBlock & { className?: string }

export const CollapsibleBlockComponent: React.FC<Props> = ({ title, content, className }) => {
  const [open, setOpen] = useState(false)

  if (!title) return null

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between bg-[#F3F3F3] px-5 py-4 text-base font-medium text-[#111111] cursor-pointer transition-colors hover:bg-[#E8E8E8]"
        aria-expanded={open}
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="w-5 h-5 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 shrink-0" />
        )}
      </button>
      {open && content && (
        <div className="bg-[#F3F3F3] px-8 py-6">
          <RichText data={content} enableGutter={false} enableProse={false} />
        </div>
      )}
    </div>
  )
}
