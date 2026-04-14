import type { Block } from 'payload'

import { createBlockEditor } from '@/fields/blockLexical'
import { FileLink } from '@/blocks/FileLink/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { Image } from '@/blocks/Image/config'
import { styleOptions } from '@/utilities/blockStyles'

export const Section: Block = {
  slug: 'section',
  imageURL: '/blocks/section.svg',
  interfaceName: 'SectionBlock',
  labels: {
    singular: { en: 'Section', sk: 'Sekcia' },
    plural: { en: 'Sections', sk: 'Sekcie' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'none',
      options: [...styleOptions],
    },
    {
      name: 'padding',
      type: 'select',
      label: { en: 'Padding', sk: 'Odsadenie' },
      defaultValue: 'none',
      options: [
        { label: { en: 'None', sk: 'Žiadne' }, value: 'none' },
        { label: { en: 'Small', sk: 'Malé' }, value: 'sm' },
        { label: { en: 'Default', sk: 'Predvolené' }, value: 'default' },
        { label: { en: 'Large', sk: 'Veľké' }, value: 'lg' },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
      editor: createBlockEditor({
        inlineBlocks: [Image, FileLink, Collapsible, ContactReference, SubjectReference],
      }),
    },
  ],
}
