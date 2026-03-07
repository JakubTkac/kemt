import React from 'react'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation } from '@/payload-types'
import type { Locale } from '@/i18n/config'
import { UiTranslationProvider } from './UiTranslationContext'

export const Providers: React.FC<{
  children: React.ReactNode
  locale: Locale
}> = async ({ children, locale }) => {
  const uiTranslations = (await getCachedGlobal(
    'ui-translations',
    0,
    locale,
  )()) as UiTranslation

  return <UiTranslationProvider value={uiTranslations}>{children}</UiTranslationProvider>
}
