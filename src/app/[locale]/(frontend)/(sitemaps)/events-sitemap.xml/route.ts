import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { locales } from '@/i18n/config'

const eventsPath: Record<string, string> = {
  sk: 'udalosti',
  en: 'events',
}

const getEventsSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'

    const dateFallback = new Date().toISOString()
    const sitemap: { loc: string; lastmod: string }[] = []

    for (const locale of locales) {
      const results = await payload.find({
        collection: 'events',
        overrideAccess: false,
        depth: 0,
        limit: 1000,
        pagination: false,
        locale,
        where: {
          _status: { equals: 'published' },
        },
        select: {
          slug: true,
          updatedAt: true,
        },
      })

      const pathSegment = eventsPath[locale] || 'udalosti'

      for (const event of results.docs) {
        if (!event?.slug) continue
        sitemap.push({
          loc: `${SITE_URL}/${locale}/archive/${pathSegment}/${event.slug}`,
          lastmod: event.updatedAt || dateFallback,
        })
      }
    }

    return sitemap
  },
  ['events-sitemap'],
  {
    tags: ['events-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getEventsSitemap()
  return getServerSideSitemap(sitemap)
}
