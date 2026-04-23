import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Event } from '@/payload-types'
import { locales } from '@/i18n/config'

async function revalidateAllLocaleSlugs(
  payload: Parameters<CollectionAfterChangeHook>[0]['req']['payload'],
  eventId: number,
) {
  for (const locale of locales) {
    try {
      const localeDoc = await payload.findByID({
        collection: 'events',
        id: eventId,
        locale,
        select: { slug: true },
      })
      if (localeDoc?.slug) {
        revalidatePath(`/${locale}/archive/udalosti/${localeDoc.slug}`)
      }
    } catch {
      // locale version may not exist
    }
  }
  for (const locale of locales) {
    revalidatePath(`/${locale}/archive/udalosti`)
  }
}

export const revalidateEvent: CollectionAfterChangeHook<Event> = async ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      payload.logger.info(`Revalidating event: ${doc.slug}`)
      await revalidateAllLocaleSlugs(payload, doc.id)
      revalidateTag('events-sitemap')
    }

    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      await revalidateAllLocaleSlugs(payload, doc.id)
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
    if (doc.slug) {
      for (const locale of locales) {
        revalidatePath(`/${locale}/archive/udalosti/${doc.slug}`)
        revalidatePath(`/${locale}/archive/udalosti`)
      }
    }
    revalidateTag('events-sitemap')
  }

  return doc
}
