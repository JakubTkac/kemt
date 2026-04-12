import type { Block } from 'payload'

export const ArticleReference: Block = {
  slug: 'articleReference',
  imageURL: '/blocks/article-ref.svg',
  interfaceName: 'ArticleReferenceBlock',
  labels: {
    singular: { en: 'Article Reference', sk: 'Odkaz na článok' },
    plural: { en: 'Article References', sk: 'Odkazy na články' },
  },
  admin: { group: { en: 'References', sk: 'Referencie' } },
  fields: [
    {
      name: 'articles',
      type: 'relationship',
      relationTo: 'articles',
      hasMany: true,
      required: true,
      label: { en: 'Articles', sk: 'Články' },
    },
  ],
}
