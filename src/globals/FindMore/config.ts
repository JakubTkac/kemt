import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'

export const FindMore: GlobalConfig = {
  slug: 'find-more',
  access: {
    read: () => true,
  },
  admin: {
    group: { en: 'Layout', sk: 'Rozloženie' },
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
      defaultValue: 'Zistiť viac',
    },
    {
      name: 'columns',
      type: 'array',
      label: { en: 'Link Columns', sk: 'Stĺpce odkazov' },
      minRows: 1,
      maxRows: 4,
      fields: [
        {
          name: 'links',
          type: 'array',
          label: { en: 'Links', sk: 'Odkazy' },
          minRows: 1,
          fields: [
            link({
              appearances: false,
            }),
          ],
        },
      ],
    },
  ],
}
