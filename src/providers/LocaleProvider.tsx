'use client'
import React, { createContext, useContext, useState, ReactNode } from 'react'

interface LocaleContextValue {
  locale: string
  setLocale: (locale: string) => void
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined)

export const useLocale = (): LocaleContextValue => {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}

interface LocaleProviderProps {
  children: ReactNode
  initialLocale: string
}

const LocaleProvider: React.FC<LocaleProviderProps> = ({ children, initialLocale }) => {
  const [locale, setLocale] = useState(initialLocale)

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
}

export default LocaleProvider
