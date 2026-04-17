'use client'

import React, { createContext, useContext } from 'react'
import type { WebsiteSetting } from '@/payload-types'

const WebsiteSettingsContext = createContext<WebsiteSetting | null>(null)

export const WebsiteSettingsProvider: React.FC<{
  value: WebsiteSetting
  children: React.ReactNode
}> = ({ value, children }) => (
  <WebsiteSettingsContext.Provider value={value}>{children}</WebsiteSettingsContext.Provider>
)

export function useWebsiteSettings(): WebsiteSetting {
  const ctx = useContext(WebsiteSettingsContext)
  return ctx ?? ({} as WebsiteSetting)
}
