import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'
import type { Footer as FooterType, UiTranslation, WebsiteSetting } from '@/payload-types'
import { FooterClient } from './Component.client'
import RichText from '@/components/RichText'
import type { Locale } from '@/i18n/config'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

interface FooterProps {
  locale?: Locale
}

// Parallel structure to `footerData.columns`:
//   columnsContent[columnIdx][sectionIdx][cellIdx] = pre-rendered richtext
// For link columns and cells without content, the slot stays null/undefined.
export type FooterColumnsContent = Array<Array<Array<React.ReactNode | null>> | null>

export async function Footer({ locale = 'sk' }: FooterProps) {
  const [footerData, uiT, ws] = await Promise.all([
    getCachedGlobal('footer', 2, locale)() as Promise<FooterType>,
    getCachedGlobal('ui-translations', 0, locale)() as Promise<UiTranslation>,
    getCachedGlobal('website-settings', 0, locale)() as Promise<WebsiteSetting>,
  ])

  // Pre-render every text cell's rich content on the server so the client
  // component never has to import the richtext renderer (which would pull
  // in server-only block components). Client just slots the ReactNode in
  // place. The nesting mirrors the schema: column → section → cell.
  const columnsContent: FooterColumnsContent = (footerData?.columns ?? []).map((col) => {
    if (col.type !== 'text' || !col.sections) return null
    return col.sections.map((section) => {
      return (section.cells ?? []).map((cell, cellIdx) => {
        if (!cell.content) return null
        return (
          <RichText
            key={cell.id ?? cellIdx}
            data={cell.content as DefaultTypedEditorState}
            enableGutter={false}
            enableProse={false}
            className="footer-richtext text-sm"
          />
        )
      })
    })
  })

  return (
    <FooterClient
      key={locale}
      data={footerData}
      locale={locale}
      columnsContent={columnsContent}
      privacyPolicyUrl={ws?.privacyPolicyUrl || undefined}
      cookieSettingsLabel={uiT?.cookieSettingsLabel || 'Nastavenia cookies'}
      privacyPolicyLabel={uiT?.privacyPolicyLabel || 'Podmienky ochrany súkromia'}
    />
  )
}
