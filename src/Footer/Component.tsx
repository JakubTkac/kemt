import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'
import type { Footer as FooterType, UiTranslation, WebsiteSetting } from '@/payload-types'
import { FooterClient } from './Component.client'
import type { Locale } from '@/i18n/config'

interface FooterProps {
  locale?: Locale
}

export async function Footer({ locale = 'sk' }: FooterProps) {
  const footerData = (await getCachedGlobal('footer', 2, locale)()) as FooterType
  const uiT = (await getCachedGlobal('ui-translations', 0, locale)()) as UiTranslation
  const ws = (await getCachedGlobal('website-settings', 0, locale)()) as WebsiteSetting

  return (
    <FooterClient
      key={locale}
      data={footerData}
      locale={locale}
      privacyPolicyUrl={ws?.privacyPolicyUrl || undefined}
      cookieSettingsLabel={uiT?.cookieSettingsLabel || 'Nastavenia cookies'}
      privacyPolicyLabel={uiT?.privacyPolicyLabel || 'Podmienky ochrany súkromia'}
    />
  )
}
