import React from 'react'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation, WebsiteSetting, BlockTranslation } from '@/payload-types'
import type { Locale } from '@/i18n/config'
import { UiTranslationProvider } from './UiTranslationContext'
import { WebsiteSettingsProvider } from './WebsiteSettingsContext'
import { BlockTranslationProvider } from './BlockTranslationContext'

export const Providers: React.FC<{
  children: React.ReactNode
  locale: Locale
}> = async ({ children, locale }) => {
  const [uiTranslations, websiteSettings, blockTranslations] = await Promise.all([
    getCachedGlobal('ui-translations', 0, locale)() as Promise<UiTranslation>,
    getCachedGlobal('website-settings', 0, locale)() as Promise<WebsiteSetting>,
    getCachedGlobal('block-translations', 0, locale)().catch(() => ({}) as BlockTranslation),
  ])

  return (
    <UiTranslationProvider value={uiTranslations}>
      <WebsiteSettingsProvider value={websiteSettings}>
        <BlockTranslationProvider value={blockTranslations}>{children}</BlockTranslationProvider>
      </WebsiteSettingsProvider>
    </UiTranslationProvider>
  )
}
