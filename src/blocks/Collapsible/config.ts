import type { Block } from 'payload'

import { createBlockEditor } from '@/fields/blockLexical'
import { FileLink } from '@/blocks/FileLink/config'
import { Image } from '@/blocks/Image/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { styleOptionsNoNone } from '@/utilities/blockStyles'

export const Collapsible: Block = {
  slug: 'collapsible',
  imageURL: '/blocks/collapsible.svg',
  interfaceName: 'CollapsibleBlock',
  labels: {
    singular: { en: 'Collapsible', sk: 'Rozbaľovací blok' },
    plural: { en: 'Collapsibles', sk: 'Rozbaľovacie bloky' },
  },
  admin: { group: { en: 'Text', sk: 'Text' } },
  fields: [
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'primaryLight',
      options: [...styleOptionsNoNone],
    },
    {
      name: 'title',
      type: 'text',
      label: { en: 'Title', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      admin: {
        description: {
          en: 'Optional image displayed in the header (e.g. flag, icon)',
          sk: 'Voliteľný obrázok zobrazený v hlavičke (napr. vlajka, ikona)',
        },
      },
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
      // Does NOT include Collapsible itself (prevents recursion)
      editor: createBlockEditor({
        headings: ['h3', 'h4'],
        inlineBlocks: [Image, FileLink, ContactReference, SubjectReference],
      }),
    },
  ],
}
