import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'
import { locales } from '@/i18n/config'

function getPagePath(doc: Page): string {
  const pageType = doc.pageType
  if (pageType === 'articleIndex') return '/archive/clanky'
  if (pageType === 'articleDetail') return '/archive/clanky/[slug]'
  return doc.slug === 'home' ? '/' : `/${doc.slug}`
}

function revalidateAllLocales(path: string) {
  for (const locale of locales) {
    revalidatePath(`/${locale}${path === '/' ? '' : path}`)
  }
}

export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = getPagePath(doc)

      payload.logger.info(`Revalidating page at path: ${path}`)

      revalidateAllLocales(path)
      revalidateTag('pages-sitemap')
    }

    // If the page was previously published, we need to revalidate the old path
    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      const oldPath = getPagePath(previousDoc)

      payload.logger.info(`Revalidating old page at path: ${oldPath}`)

      revalidateAllLocales(oldPath)
      revalidateTag('pages-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = getPagePath(doc)
    revalidateAllLocales(path)
    revalidateTag('pages-sitemap')
  }

  return doc
}
