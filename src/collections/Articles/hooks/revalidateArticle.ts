import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Article } from '@/payload-types'
import { locales } from '@/i18n/config'

const articlesPaths: Record<string, string> = {
  sk: 'clanky',
  en: 'articles',
}

function revalidateAllLocales(slug: string) {
  for (const locale of locales) {
    const segment = articlesPaths[locale] || 'clanky'
    revalidatePath(`/${locale}/archive/${segment}/${slug}`)
    // Also revalidate the listing page
    revalidatePath(`/${locale}/archive/${segment}`)
  }
}

export const revalidateArticle: CollectionAfterChangeHook<Article> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      payload.logger.info(`Revalidating article: ${doc.slug}`)
      if (doc.slug) revalidateAllLocales(doc.slug)
      revalidateTag('articles-sitemap')
    }

    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      payload.logger.info(`Revalidating unpublished article: ${previousDoc.slug}`)
      if (previousDoc.slug) revalidateAllLocales(previousDoc.slug)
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
    if (doc.slug) revalidateAllLocales(doc.slug)
    revalidateTag('articles-sitemap')
  }
  return doc
}
