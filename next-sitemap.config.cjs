const SITE_URL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  'https://example.com'

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  exclude: [
    '/pages-sitemap.xml',
    '/articles-sitemap.xml',
    '/contacts-sitemap.xml',
    '/subjects-sitemap.xml',
    '/events-sitemap.xml',
    '/*',
    '/*/archive/*',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        disallow: '/admin/*',
      },
    ],
    additionalSitemaps: [
      `${SITE_URL}/sk/pages-sitemap.xml`,
      `${SITE_URL}/sk/articles-sitemap.xml`,
      `${SITE_URL}/sk/contacts-sitemap.xml`,
      `${SITE_URL}/sk/subjects-sitemap.xml`,
      `${SITE_URL}/sk/events-sitemap.xml`,
    ],
  },
}
