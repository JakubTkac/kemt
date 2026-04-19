'use client'

import React, { createContext, useContext } from 'react'
import type { BlockTranslation } from '@/payload-types'

const BlockTranslationContext = createContext<BlockTranslation | null>(null)

export const BlockTranslationProvider: React.FC<{
  value: BlockTranslation
  children: React.ReactNode
}> = ({ value, children }) => (
  <BlockTranslationContext.Provider value={value}>{children}</BlockTranslationContext.Provider>
)

export function useBlockTranslations(): BlockTranslation {
  const ctx = useContext(BlockTranslationContext)
  return ctx ?? ({} as BlockTranslation)
}
