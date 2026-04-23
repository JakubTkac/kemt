import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { locales } from '@/i18n/config'

const articlesPath: Record<string, string> = {
  sk: 'clanky',
  en: 'articles',
}

const getArticlesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'

    const dateFallback = new Date().toISOString()
    const sitemap: {
      loc: string
      lastmod: string
      alternateRefs?: { href: string; hreflang: string }[]
    }[] = []

    for (const locale of locales) {
      const results = await payload.find({
        collection: 'articles',
        overrideAccess: true,
        draft: false,
        depth: 0,
        limit: 1000,
        pagination: false,
        locale,
        where: {
          _status: {
            equals: 'published',
          },
        },
        select: {
          slug: true,
          updatedAt: true,
        },
      })

      const pathSegment = articlesPath[locale] || 'clanky'

      for (const article of results.docs) {
        if (!article?.slug) continue
        sitemap.push({
          loc: `${SITE_URL}/${locale}/archive/${pathSegment}/${article.slug}`,
          lastmod: article.updatedAt || dateFallback,
        })
      }
    }

    return sitemap
  },
  ['articles-sitemap'],
  {
    tags: ['articles-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getArticlesSitemap()

  return getServerSideSitemap(sitemap)
}
