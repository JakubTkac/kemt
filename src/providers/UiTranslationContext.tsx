'use client'

import React, { createContext, useContext } from 'react'
import type { UiTranslation } from '@/payload-types'

const UiTranslationContext = createContext<UiTranslation | null>(null)

export const UiTranslationProvider: React.FC<{
  value: UiTranslation
  children: React.ReactNode
}> = ({ value, children }) => (
  <UiTranslationContext.Provider value={value}>{children}</UiTranslationContext.Provider>
)

export function useUiTranslations(): UiTranslation {
  const ctx = useContext(UiTranslationContext)
  return ctx ?? ({} as UiTranslation)
}
