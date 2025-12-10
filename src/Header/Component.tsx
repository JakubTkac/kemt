import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'
import type { Header as HeaderType } from '@/payload-types'
import type { Locale } from '@/i18n/config'

interface HeaderProps {
  locale: Locale
}

export async function Header({ locale }: HeaderProps) {
  const headerData = (await getCachedGlobal('header', 1, locale)()) as HeaderType

  return <HeaderClient data={headerData} locale={locale} />
}
