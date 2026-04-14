import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Event } from '@/payload-types'
import { locales } from '@/i18n/config'

const eventsPaths: Record<string, string> = {
  sk: 'udalosti',
  en: 'events',
}

function revalidateAllLocales(slug: string) {
  for (const locale of locales) {
    const segment = eventsPaths[locale] || 'udalosti'
    revalidatePath(`/${locale}/archive/${segment}/${slug}`)
    revalidatePath(`/${locale}/archive/${segment}`)
  }
}

export const revalidateEvent: CollectionAfterChangeHook<Event> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      payload.logger.info(`Revalidating event: ${doc.slug}`)
      if (doc.slug) revalidateAllLocales(doc.slug)
      revalidateTag('events-sitemap')
    }

    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      payload.logger.info(`Revalidating unpublished event: ${previousDoc.slug}`)
      if (previousDoc.slug) revalidateAllLocales(previousDoc.slug)
      revalidateTag('events-sitemap')
    }
  }
  return doc
}

export const revalidateEventDelete: CollectionAfterDeleteHook<Event> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    if (doc.slug) revalidateAllLocales(doc.slug)
    revalidateTag('events-sitemap')
  }
  return doc
}
