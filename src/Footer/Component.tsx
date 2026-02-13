import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'
import type { Footer as FooterType } from '@/payload-types'
import { FooterClient } from './Component.client'
import type { Locale } from '@/i18n/config'

interface FooterProps {
  locale?: Locale
}

export async function Footer({ locale = 'sk' }: FooterProps) {
  const footerData = (await getCachedGlobal('footer', 2, locale)()) as FooterType

  return <FooterClient key={locale} data={footerData} locale={locale} />
}
