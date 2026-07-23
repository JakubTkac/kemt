import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { searchPlugin } from '@payloadcms/plugin-search'
import { Plugin, type Field } from 'payload'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL, GenerateDescription } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { searchFields } from '@/search/fieldOverrides'
import { beforeSyncWithSearch } from '@/search/beforeSync'
import { skipSearchSyncWithoutLocale } from '@/search/skipSync'

import { Page, Article, Subject, Contact, Event } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { extractTextFromBlocks } from '@/utilities/extractTextFromBlocks'
import { extractTextFromLexical } from '@/utilities/extractTextFromLexical'
import { checkReferencesPlugin } from './checkReferences'

const generateTitle: GenerateTitle<Article | Page | Subject | Contact | Event> = ({ doc }) => {
  if (!doc) return 'KPS'

  // subject -> "Name - Abbreviation (Code)"
  if ('code' in doc && doc.code) {
    const subject = doc as Subject
    if (subject.abbreviation) {
      return `${subject.name} - ${subject.abbreviation} (${subject.code})`
    }
    return `${subject.name} (${subject.code})`
  }

  // contact ->  use fullName
  if ('fullName' in doc && doc.fullName) {
    return `${doc.fullName} | KPS`
  }

  // article/page seo descs
  if ('title' in doc && doc.title) return `${doc.title} | KPS`
  return 'KPS'
}

const generateDescription: (args: { doc: Record<string, unknown> }) => string = ({ doc }) => {
  if (!doc) return ''

  // subject use learningOutcomes
  if (doc.learningOutcomes && typeof doc.learningOutcomes === 'string') {
    const text = doc.learningOutcomes as string
    return text.length > 150 ? text.slice(0, 147) + '...' : text
  }

  // contact -> build from subtitle + category + contact info
  if (doc.firstName || doc.lastName || doc.fullName) {
    const parts: string[] = []
    if (doc.subtitle && typeof doc.subtitle === 'string') parts.push(doc.subtitle)
    if (
      doc.category &&
      typeof doc.category === 'object' &&
      (doc.category as Record<string, unknown>).title
    ) {
      parts.push(String((doc.category as Record<string, unknown>).title))
    }
    if (doc.office && typeof doc.office === 'string') parts.push(doc.office)
    if (doc.email && typeof doc.email === 'string') parts.push(doc.email)
    if (doc.phone && typeof doc.phone === 'string') parts.push(doc.phone)
    if (parts.length > 0) {
      const text = parts.join(' | ')
      return text.length > 150 ? text.slice(0, 147) + '...' : text
    }
  }

  // events ->  description
  if (
    doc.description &&
    typeof doc.description === 'object' &&
    'root' in (doc.description as object)
  ) {
    const text = extractTextFromLexical(doc.description, 150)
    if (text) return text
  }

  if (doc.layout && Array.isArray(doc.layout)) {
    const text = extractTextFromBlocks(doc.layout, 150)
    if (text) return text
  }

  return ''
}

const generateURL: GenerateURL<Article | Page | Subject | Contact | Event> = ({ doc }) => {
  const url = getServerSideURL()

  return doc?.slug ? `${url}/${doc.slug}` : url
}

export const plugins: Plugin[] = [
  checkReferencesPlugin,
  redirectsPlugin({
    collections: ['pages', 'articles'],
    overrides: {
      fields: ({ defaultFields }: { defaultFields: Field[] }): Field[] => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                ...('admin' in field ? field.admin : {}),
                description: {
                  en: 'You will need to rebuild the website when changing this field.',
                  sk: 'Pri zmene tohto poľa bude potrebné znovu zostaviť webovú stránku.',
                },
              },
            } as Field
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
    generateDescription: generateDescription as GenerateDescription,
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
    collections: ['pages', 'articles', 'contacts', 'subjects', 'events'],
    beforeSync: beforeSyncWithSearch,
    skipSync: skipSearchSyncWithoutLocale,
    searchOverrides: {
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
    },
  }),
]
