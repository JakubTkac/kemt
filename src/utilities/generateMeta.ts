import type { Metadata } from 'next'

import type { Media, Page, Article, Contact, Subject, Config } from '../payload-types'

import { mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'
import { getWebsiteSettings, getDepartmentName } from './getWebsiteSettings'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null, fallbackUrl?: string) => {
  const serverUrl = getServerSideURL()

  let url = fallbackUrl || serverUrl + '/kemt_logo.webp'

  if (image && typeof image === 'object' && 'url' in image) {
    const ogUrl = image.sizes?.og?.url

    url = ogUrl ? serverUrl + ogUrl : serverUrl + image.url
  }

  return url
}

export const generateMeta = async (args: {
  doc: Partial<Page> | Partial<Article> | Partial<Contact> | Partial<Subject> | null
}): Promise<Metadata> => {
  const { doc } = args
  const settings = await getWebsiteSettings()
  const deptName = getDepartmentName(settings)

  const defaultOgUrl = settings.defaultOgImage && typeof settings.defaultOgImage === 'object'
    ? getServerSideURL() + (settings.defaultOgImage.sizes?.og?.url || settings.defaultOgImage.url)
    : undefined

  const ogImage = getImageURL(doc?.meta?.image, defaultOgUrl)

  const title = doc?.meta?.title ? `${doc.meta.title} | ${deptName}` : deptName

  return {
    description: doc?.meta?.description,
    openGraph: mergeOpenGraph({
      description: doc?.meta?.description || '',
      images: ogImage
        ? [
            {
              url: ogImage,
            },
          ]
        : undefined,
      title,
      url: Array.isArray(doc?.slug) ? doc?.slug.join('/') : '/',
    }),
    title,
  }
}
