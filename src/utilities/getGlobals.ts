import type { Config } from 'src/payload-types'
import type { Locale } from '@/i18n/config'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { unstable_cache } from 'next/cache'

type Global = keyof Config['globals']

async function getGlobal(slug: Global, depth = 0, locale?: Locale) {
  const payload = await getPayload({ config: configPromise })

  const global = await payload.findGlobal({
    slug,
    depth,
    locale,
  })

  return global
}

export const getCachedGlobal = (slug: Global, depth = 0, locale?: Locale) =>
  unstable_cache(async () => getGlobal(slug, depth, locale), [slug, locale || 'sk'], {
    tags: [`global_${slug}`],
  })
