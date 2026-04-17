import React from 'react'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation, WebsiteSetting } from '@/payload-types'
import type { Locale } from '@/i18n/config'
import { UiTranslationProvider } from './UiTranslationContext'
import { WebsiteSettingsProvider } from './WebsiteSettingsContext'

export const Providers: React.FC<{
  children: React.ReactNode
  locale: Locale
}> = async ({ children, locale }) => {
  const [uiTranslations, websiteSettings] = await Promise.all([
    getCachedGlobal('ui-translations', 0, locale)() as Promise<UiTranslation>,
    getCachedGlobal('website-settings', 0, locale)() as Promise<WebsiteSetting>,
  ])

  return (
    <UiTranslationProvider value={uiTranslations}>
      <WebsiteSettingsProvider value={websiteSettings}>{children}</WebsiteSettingsProvider>
    </UiTranslationProvider>
  )
}
