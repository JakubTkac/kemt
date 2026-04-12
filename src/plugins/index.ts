import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { searchPlugin } from '@payloadcms/plugin-search'
import { Plugin } from 'payload'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { searchFields } from '@/search/fieldOverrides'
import { beforeSyncWithSearch } from '@/search/beforeSync'

import { Page, Article, Subject, Contact } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { extractTextFromBlocks } from '@/utilities/extractTextFromBlocks'

const generateTitle: GenerateTitle<Article | Page | Subject | Contact> = ({ doc }) => {
  if (!doc) return 'KPS'

  // Subject: "Name - Abbreviation (Code)"
  const d = doc as unknown as Record<string, unknown>
  if (d.code && d.abbreviation) {
    return `${d.name} - ${d.abbreviation} (${d.code})`
  }
  if (d.code) {
    return `${d.name} (${d.code})`
  }

  // Contact: use fullName
  if (d.fullName) {
    return `${d.fullName} | KPS`
  }

  // Article/Page
  if ('title' in doc && doc.title) return `${doc.title} | KPS`
  return 'KPS'
}

const generateDescription: (args: { doc: Record<string, unknown> }) => string = ({ doc }) => {
  if (!doc) return ''

  // Subject: use learningOutcomes
  if (doc.learningOutcomes && typeof doc.learningOutcomes === 'string') {
    const text = doc.learningOutcomes as string
    return text.length > 150 ? text.slice(0, 147) + '...' : text
  }

  // Contact: use subtitle, then fall through to layout
  if (doc.subtitle && typeof doc.subtitle === 'string') {
    const text = doc.subtitle as string
    return text.length > 150 ? text.slice(0, 147) + '...' : text
  }

  // Pages, Articles, Contacts, Subjects (extra content): extract from layout blocks
  if (doc.layout && Array.isArray(doc.layout)) {
    const text = extractTextFromBlocks(doc.layout, 150)
    if (text) return text
  }

  return ''
}

const generateURL: GenerateURL<Article | Page | Subject | Contact> = ({ doc }) => {
  const url = getServerSideURL()

  return doc?.slug ? `${url}/${doc.slug}` : url
}

export const plugins: Plugin[] = [
  redirectsPlugin({
    collections: ['pages', 'articles'],
    overrides: {
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: {
                  en: 'You will need to rebuild the website when changing this field.',
                  sk: 'Pri zmene tohto poľa bude potrebné znovu zostaviť webovú stránku.',
                },
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  seoPlugin({
    generateTitle,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    generateDescription: generateDescription as (...args: any[]) => string,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formOverrides: {
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
    },
  }),
  searchPlugin({
    collections: ['pages', 'articles'],
    beforeSync: beforeSyncWithSearch,
    searchOverrides: {
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
    },
  }),
]
