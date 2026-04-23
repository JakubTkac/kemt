import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Article } from '@/payload-types'
import { locales } from '@/i18n/config'

async function revalidateAllLocaleSlugs(
  payload: Parameters<CollectionAfterChangeHook>[0]['req']['payload'],
  articleId: number,
) {
  for (const locale of locales) {
    try {
      const localeDoc = await payload.findByID({
        collection: 'articles',
        id: articleId,
        locale,
        select: { slug: true },
      })
      if (localeDoc?.slug) {
        payload.logger.info(`Revalidating article: /${locale}/archive/clanky/${localeDoc.slug}`)
        revalidatePath(`/${locale}/archive/clanky/${localeDoc.slug}`)
      }
    } catch {
      // locale version may not exist
    }
  }
  for (const locale of locales) {
    revalidatePath(`/${locale}/archive/clanky`)
  }
}

export const revalidateArticle: CollectionAfterChangeHook<Article> = async ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      await revalidateAllLocaleSlugs(payload, doc.id)
      revalidateTag('articles-sitemap')
    }

    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      await revalidateAllLocaleSlugs(payload, doc.id)
      revalidateTag('articles-sitemap')
    }
  }
  return doc
}

export const revalidateArticleDelete: CollectionAfterDeleteHook<Article> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    if (doc.slug) {
      for (const locale of locales) {
        revalidatePath(`/${locale}/archive/clanky/${doc.slug}`)
        revalidatePath(`/${locale}/archive/clanky`)
      }
    }
    revalidateTag('articles-sitemap')
  }

  return doc
}
