import type { Block } from 'payload'
import {
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  LinkFeature,
  ParagraphFeature,
  InlineToolbarFeature,
  TextStateFeature,
  defaultColors,
} from '@payloadcms/richtext-lexical'

const cellEditor = lexicalEditor({
  features: [
    ParagraphFeature(),
    BoldFeature(),
    ItalicFeature(),
    LinkFeature(),
    TextStateFeature({
      state: {
        color: defaultColors.text,
      },
    }),
    InlineToolbarFeature(),
  ],
})

export const Table: Block = {
  slug: 'table',
  imageURL: '/blocks/table.svg',
  interfaceName: 'TableBlock',
  labels: {
    singular: { en: 'Table', sk: 'Tabuľka' },
    plural: { en: 'Tables', sk: 'Tabuľky' },
  },
  admin: { group: { en: 'Media & Files', sk: 'Médiá a súbory' } },
  fields: [
    {
      name: 'headerRow',
      type: 'checkbox',
      label: { en: 'First row is header', sk: 'Prvý riadok je hlavička' },
      defaultValue: true,
    },
    {
      name: 'stripedRows',
      type: 'checkbox',
      label: { en: 'Striped rows', sk: 'Pruhované riadky' },
      defaultValue: false,
    },
    {
      name: 'enableSorting',
      type: 'checkbox',
      label: { en: 'Enable column sorting', sk: 'Povoliť triedenie stĺpcov' },
      defaultValue: false,
    },
    {
      type: 'row',
      admin: {
        condition: (_, siblingData) => siblingData?.enableSorting === true,
      },
      fields: [
        {
          name: 'initialSortField',
          type: 'number',
          label: { en: 'Initial Sort Column (index)', sk: 'Počiatočný stĺpec triedenia (index)' },
          defaultValue: 0,
          min: 0,
          admin: {
            description: {
              en: 'Column index to sort by initially (0 = first column)',
              sk: 'Index stĺpca pre počiatočné triedenie (0 = prvý stĺpec)',
            },
            width: '50%',
          },
        },
        {
          name: 'sortDirection',
          type: 'radio',
          label: { en: 'Sort Direction', sk: 'Smer triedenia' },
          defaultValue: 'asc',
          options: [
            { label: { en: 'Ascending', sk: 'Vzostupne' }, value: 'asc' },
            { label: { en: 'Descending', sk: 'Zostupne' }, value: 'desc' },
          ],
          admin: {
            layout: 'horizontal',
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      label: { en: 'Rows', sk: 'Riadky' },
      minRows: 1,
      fields: [
        {
          name: 'cells',
          type: 'array',
          label: { en: 'Cells', sk: 'Bunky' },
          minRows: 1,
          fields: [
            {
              name: 'content',
              type: 'richText',
              label: { en: 'Content', sk: 'Obsah' },
              localized: true,
              editor: cellEditor,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'colSpan',
                  type: 'number',
                  label: { en: 'Column Span', sk: 'Rozsah stĺpcov' },
                  defaultValue: 1,
                  min: 1,
                  admin: {
                    width: '33%',
                    description: {
                      en: 'How many columns this cell spans',
                      sk: 'Počet stĺpcov, ktoré táto bunka zaberá',
                    },
                  },
                },
                {
                  name: 'rowSpan',
                  type: 'number',
                  label: { en: 'Row Span', sk: 'Rozsah riadkov' },
                  defaultValue: 1,
                  min: 1,
                  admin: {
                    width: '33%',
                    description: {
                      en: 'How many rows this cell spans',
                      sk: 'Počet riadkov, ktoré táto bunka zaberá',
                    },
                  },
                },
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: { en: 'Background Color', sk: 'Farba pozadia' },
                  defaultValue: 'none',
                  options: [
                    { label: { en: 'None', sk: 'Žiadna' }, value: 'none' },
                    { label: { en: 'Gold', sk: 'Zlatá' }, value: 'gold' },
                    { label: { en: 'Light Gold', sk: 'Svetlá zlatá' }, value: 'lightGold' },
                    { label: { en: 'Light Gray', sk: 'Svetlá sivá' }, value: 'lightGray' },
                    { label: { en: 'White', sk: 'Biela' }, value: 'white' },
                    { label: { en: 'Custom', sk: 'Vlastná' }, value: 'custom' },
                  ],
                  admin: {
                    width: '33%',
                  },
                },
              ],
            },
            {
              name: 'customBackgroundColor',
              type: 'text',
              label: { en: 'Custom Background Color (hex)', sk: 'Vlastná farba pozadia (hex)' },
              admin: {
                placeholder: '#FF5733',
                description: {
                  en: 'Enter a hex color code (e.g. #FF5733)',
                  sk: 'Zadajte hex kód farby (napr. #FF5733)',
                },
                condition: (_, siblingData) => siblingData?.backgroundColor === 'custom',
              },
              validate: (value: string | null | undefined, { siblingData }: { siblingData: Record<string, unknown> }) => {
                if (siblingData?.backgroundColor !== 'custom') return true
                if (!value) return 'Hex color is required when using custom background'
                if (!/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value)) {
                  return 'Please enter a valid hex color (e.g. #FF5733 or #F53)'
                }
                return true
              },
            },
          ],
        },
      ],
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/blocks/Table/RowLabel#RowLabel',
        },
      },
    },
  ],
}
