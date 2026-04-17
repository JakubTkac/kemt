import React from 'react'
import type { PageLinksBlock as PageLinksBlockProps, UiTranslation } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { PageLinksInner } from './Inner'

export const PageLinksBlockComponent: React.FC<PageLinksBlockProps & { locale?: string }> = async (
  props,
) => {
  const { locale } = props
  const ui = (await getCachedGlobal(
    'ui-translations',
    0,
    locale as 'sk' | 'en' | undefined,
  )()) as UiTranslation
  return <PageLinksInner {...props} ariaLabel={ui?.pageLinksAriaLabel || 'Page links'} />
}
