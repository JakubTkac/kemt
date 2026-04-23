import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'
import { locales } from '@/i18n/config'

function slugToPath(slug: string): string {
  return slug === 'home' ? '' : `/${slug}`
}

async function revalidateAllLocaleSlugs(
  payload: Parameters<CollectionAfterChangeHook>[0]['req']['payload'],
  pageId: number,
) {
  for (const locale of locales) {
    try {
      const localeDoc = await payload.findByID({
        collection: 'pages',
        id: pageId,
        locale,
        select: { slug: true },
      })
      if (localeDoc?.slug) {
        const path = `/${locale}${slugToPath(localeDoc.slug)}`
        payload.logger.info(`Revalidating page: ${path}`)
        revalidatePath(path)
      }
    } catch {
      // locale version may not exist
    }
  }
}

export const revalidatePage: CollectionAfterChangeHook<Page> = async ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      await revalidateAllLocaleSlugs(payload, doc.id)
      revalidateTag('pages-sitemap')
    }

    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      await revalidateAllLocaleSlugs(payload, doc.id)
      revalidateTag('pages-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    for (const locale of locales) {
      if (doc.slug) {
        revalidatePath(`/${locale}${slugToPath(doc.slug)}`)
      }
    }
    revalidateTag('pages-sitemap')
  }

  return doc
}
