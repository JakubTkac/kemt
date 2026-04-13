import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { locales } from '@/i18n/config'

const subjectsPath: Record<string, string> = {
  sk: 'predmety',
  en: 'subjects',
}

const getSubjectsSitemap = unstable_cache(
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
        collection: 'subjects',
        overrideAccess: false,
        depth: 0,
        limit: 1000,
        pagination: false,
        locale,
        select: {
          slug: true,
          updatedAt: true,
        },
      })

      const pathSegment = subjectsPath[locale] || 'predmety'

      for (const subject of results.docs) {
        if (!subject?.slug) continue
        sitemap.push({
          loc: `${SITE_URL}/${locale}/archive/${pathSegment}/${subject.slug}`,
          lastmod: subject.updatedAt || dateFallback,
        })
      }
    }

    return sitemap
  },
  ['subjects-sitemap'],
  {
    tags: ['subjects-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getSubjectsSitemap()
  return getServerSideSitemap(sitemap)
}
