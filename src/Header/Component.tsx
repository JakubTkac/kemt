import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'
import type { Header as HeaderType, MainNavigation } from '@/payload-types'
import type { Locale } from '@/i18n/config'

interface HeaderProps {
  locale: Locale
}

export async function Header({ locale }: HeaderProps) {
  const [headerData, navigationData] = await Promise.all([
    getCachedGlobal('header', 1, locale)() as Promise<HeaderType>,
    getCachedGlobal('main-navigation', 1, locale)() as Promise<MainNavigation>,
  ])

  return <HeaderClient data={headerData} navigation={navigationData} locale={locale} />
}
