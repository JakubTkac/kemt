import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { locales } from '@/i18n/config'

const contactsPath: Record<string, string> = {
  sk: 'kontakty',
  en: 'contacts',
}

const getContactsSitemap = unstable_cache(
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
        collection: 'contacts',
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

      const pathSegment = contactsPath[locale] || 'kontakty'

      for (const contact of results.docs) {
        if (!contact?.slug) continue
        sitemap.push({
          loc: `${SITE_URL}/${locale}/archive/${pathSegment}/${contact.slug}`,
          lastmod: contact.updatedAt || dateFallback,
        })
      }
    }

    return sitemap
  },
  ['contacts-sitemap'],
  {
    tags: ['contacts-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getContactsSitemap()

  return getServerSideSitemap(sitemap)
}
