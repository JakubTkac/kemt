import { withPayload } from '@payloadcms/next/withPayload'

import redirects from './redirects.js'

const NEXT_PUBLIC_SERVER_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined || process.env.__NEXT_PRIVATE_ORIGIN || 'http://localhost:3000'

const EXTRA_IMAGE_HOSTS = process.env.NEXT_IMAGE_REMOTE_HOSTS?.split(',')
  .map((item) => item.trim())
  .filter(Boolean)
const allowedImageHosts = [
  NEXT_PUBLIC_SERVER_URL,
  'https://kps.fei.tuke.sk',
  'https://www.kps.fei.tuke.sk',
  ...(EXTRA_IMAGE_HOSTS || []),
]

const staticGenerationMaxConcurrency = Number(
  process.env.NEXT_STATIC_GENERATION_MAX_CONCURRENCY || 1,
)
const staticGenerationMinPagesPerWorker = Number(
  process.env.NEXT_STATIC_GENERATION_MIN_PAGES_PER_WORKER || 1000,
)

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  "style-src 'self' 'unsafe-inline' https:",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
  "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://region1.google-analytics.com",
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://maps.google.com https://www.google.com",
  "media-src 'self' blob: https:",
  "worker-src 'self' blob:",
  'upgrade-insecure-requests',
].join('; ')

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 7,
    remotePatterns: [
      ...allowedImageHosts.filter(Boolean).map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', ''),
        }
      }),
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  experimental: {
    staticGenerationMaxConcurrency,
    staticGenerationMinPagesPerWorker,
  },
  reactStrictMode: true,
  redirects,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: contentSecurityPolicy },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()',
          },
        ],
      },
      {
        source: '/api/media/file/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/media/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
  async rewrites() {
    return [
      // EN locale archive aliases -> SK route handlers
      { source: '/:locale/archive/articles', destination: '/:locale/archive/clanky' },
      { source: '/:locale/archive/articles/:slug', destination: '/:locale/archive/clanky/:slug' },
      { source: '/:locale/archive/contacts', destination: '/:locale/archive/kontakty' },
      { source: '/:locale/archive/contacts/:slug', destination: '/:locale/archive/kontakty/:slug' },
      { source: '/:locale/archive/events', destination: '/:locale/archive/udalosti' },
      { source: '/:locale/archive/events/:slug', destination: '/:locale/archive/udalosti/:slug' },
    ]
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
