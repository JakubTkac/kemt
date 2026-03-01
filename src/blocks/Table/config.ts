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
  interfaceName: 'TableBlock',
  labels: {
    singular: 'Table',
    plural: 'Tables',
  },
  fields: [
    {
      name: 'headerRow',
      type: 'checkbox',
      label: 'First row is header',
      defaultValue: true,
    },
    {
      name: 'stripedRows',
      type: 'checkbox',
      label: 'Striped rows',
      defaultValue: false,
    },
    {
      name: 'enableSorting',
      type: 'checkbox',
      label: 'Enable column sorting',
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
          label: 'Initial Sort Column (index)',
          defaultValue: 0,
          min: 0,
          admin: {
            description: 'Column index to sort by initially (0 = first column)',
            width: '50%',
          },
        },
        {
          name: 'sortDirection',
          type: 'radio',
          label: 'Sort Direction',
          defaultValue: 'asc',
          options: [
            { label: 'Ascending', value: 'asc' },
            { label: 'Descending', value: 'desc' },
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
      label: 'Rows',
      minRows: 1,
      fields: [
        {
          name: 'cells',
          type: 'array',
          label: 'Cells',
          minRows: 1,
          fields: [
            {
              name: 'content',
              type: 'richText',
              label: 'Content',
              localized: true,
              editor: cellEditor,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'colSpan',
                  type: 'number',
                  label: 'Column Span',
                  defaultValue: 1,
                  min: 1,
                  admin: {
                    width: '33%',
                    description: 'How many columns this cell spans',
                  },
                },
                {
                  name: 'rowSpan',
                  type: 'number',
                  label: 'Row Span',
                  defaultValue: 1,
                  min: 1,
                  admin: {
                    width: '33%',
                    description: 'How many rows this cell spans',
                  },
                },
                {
                  name: 'backgroundColor',
                  type: 'select',
                  label: 'Background Color',
                  defaultValue: 'none',
                  options: [
                    { label: 'None', value: 'none' },
                    { label: 'Gold', value: 'gold' },
                    { label: 'Light Gold', value: 'lightGold' },
                    { label: 'Light Gray', value: 'lightGray' },
                    { label: 'White', value: 'white' },
                    { label: 'Custom', value: 'custom' },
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
              label: 'Custom Background Color (hex)',
              admin: {
                placeholder: '#FF5733',
                description: 'Enter a hex color code (e.g. #FF5733)',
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
