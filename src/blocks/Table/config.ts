import type { Block, SelectField } from 'payload'
import { createBlockEditor } from '@/fields/blockLexical'
import { Image } from '@/blocks/Image/config'
import { FileLink } from '@/blocks/FileLink/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'

const cellEditor = createBlockEditor({
  headings: [],
  exclude: ['horizontalRule', 'relationship'],
  inlineBlocks: [Image, FileLink, ContactReference, SubjectReference],
})

/* ── Shared option arrays ── */

const bgColorOptions: SelectField['options'] = [
  { label: { en: 'None', sk: 'Žiadna' }, value: 'none' },
  { label: { en: 'Primary', sk: 'Primárna' }, value: 'primary' },
  { label: { en: 'Primary Light', sk: 'Svetlá primárna' }, value: 'primaryLight' },
  { label: { en: 'Secondary', sk: 'Sekundárna' }, value: 'secondary' },
  { label: { en: 'Dark', sk: 'Tmavá' }, value: 'dark' },
  { label: { en: 'Light Gray', sk: 'Svetlá sivá' }, value: 'lightGray' },
  { label: { en: 'White', sk: 'Biela' }, value: 'white' },
  { label: { en: 'Red', sk: 'Červená' }, value: 'red' },
  { label: { en: 'Green', sk: 'Zelená' }, value: 'green' },
  { label: { en: 'Blue', sk: 'Modrá' }, value: 'blue' },
  { label: { en: 'Purple', sk: 'Fialová' }, value: 'purple' },
  { label: { en: 'Pink', sk: 'Ružová' }, value: 'pink' },
  { label: { en: 'Yellow', sk: 'Žltá' }, value: 'yellow' },
  { label: { en: 'Cyan', sk: 'Tyrkysová' }, value: 'cyan' },
  { label: { en: 'Orange', sk: 'Oranžová' }, value: 'orange' },
  { label: { en: 'Custom', sk: 'Vlastná' }, value: 'custom' },
]

const outlineColorOptions: SelectField['options'] = [
  { label: { en: 'None', sk: 'Žiadny' }, value: 'none' },
  { label: { en: 'Default', sk: 'Predvolený' }, value: 'default' },
  { label: { en: 'Primary', sk: 'Primárny' }, value: 'primary' },
  { label: { en: 'Primary Light', sk: 'Svetlý primárny' }, value: 'primaryLight' },
  { label: { en: 'Secondary', sk: 'Sekundárny' }, value: 'secondary' },
  { label: { en: 'Dark', sk: 'Tmavý' }, value: 'dark' },
]

const borderWidthOptions: SelectField['options'] = [
  { label: { en: 'None', sk: 'Žiadny' }, value: 'none' },
  { label: { en: 'Thin', sk: 'Tenký' }, value: 'thin' },
  { label: { en: 'Medium', sk: 'Stredný' }, value: 'medium' },
  { label: { en: 'Thick', sk: 'Hrubý' }, value: 'thick' },
  { label: { en: 'Extra Thick', sk: 'Extra hrubý' }, value: 'extra' },
]

const paddingOptions: SelectField['options'] = [
  { label: { en: 'None', sk: 'Žiadna' }, value: 'none' },
  { label: { en: 'Extra Small', sk: 'Extra malý' }, value: 'xs' },
  { label: { en: 'Small', sk: 'Malý' }, value: 'sm' },
  { label: { en: 'Default', sk: 'Predvolený' }, value: 'default' },
  { label: { en: 'Medium', sk: 'Stredný' }, value: 'md' },
  { label: { en: 'Large', sk: 'Veľký' }, value: 'lg' },
  { label: { en: 'Extra Large', sk: 'Extra veľký' }, value: 'xl' },
]

const heightOptions: SelectField['options'] = [
  { label: { en: 'Auto', sk: 'Automatický' }, value: 'auto' },
  { label: { en: 'Extra Small (40px)', sk: 'Extra malý (40px)' }, value: 'element-xs' },
  { label: { en: 'Small (56px)', sk: 'Malý (56px)' }, value: 'element-sm' },
  { label: { en: 'Default (60px)', sk: 'Predvolený (60px)' }, value: 'element' },
  { label: { en: 'Medium (80px)', sk: 'Stredný (80px)' }, value: 'element-md' },
  { label: { en: 'Large (100px)', sk: 'Veľký (100px)' }, value: 'element-lg' },
  { label: { en: 'Extra Large (160px)', sk: 'Extra veľký (160px)' }, value: 'element-xl' },
]

const verticalAlignOptions: SelectField['options'] = [
  { label: { en: 'Top', sk: 'Hore' }, value: 'top' },
  { label: { en: 'Middle', sk: 'Stred' }, value: 'middle' },
  { label: { en: 'Bottom', sk: 'Dole' }, value: 'bottom' },
]

const horizontalAlignOptions: SelectField['options'] = [
  { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
  { label: { en: 'Center', sk: 'Na stred' }, value: 'center' },
  { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
]

const borderSidesFields = (prefix: string, conditionField?: string) => [
  {
    name: `${prefix}BorderTop`,
    type: 'checkbox' as const,
    label: { en: 'Top', sk: 'Horná' },
    defaultValue: true,
    admin: {
      width: '25%',
      ...(conditionField
        ? { condition: (_: unknown, s: Record<string, unknown>) => !!s?.[conditionField] && s?.[conditionField] !== 'none' }
        : {}),
    },
  },
  {
    name: `${prefix}BorderBottom`,
    type: 'checkbox' as const,
    label: { en: 'Bottom', sk: 'Dolná' },
    defaultValue: true,
    admin: {
      width: '25%',
      ...(conditionField
        ? { condition: (_: unknown, s: Record<string, unknown>) => !!s?.[conditionField] && s?.[conditionField] !== 'none' }
        : {}),
    },
  },
  {
    name: `${prefix}BorderLeft`,
    type: 'checkbox' as const,
    label: { en: 'Left', sk: 'Ľavá' },
    defaultValue: true,
    admin: {
      width: '25%',
      ...(conditionField
        ? { condition: (_: unknown, s: Record<string, unknown>) => !!s?.[conditionField] && s?.[conditionField] !== 'none' }
        : {}),
    },
  },
  {
    name: `${prefix}BorderRight`,
    type: 'checkbox' as const,
    label: { en: 'Right', sk: 'Pravá' },
    defaultValue: true,
    admin: {
      width: '25%',
      ...(conditionField
        ? { condition: (_: unknown, s: Record<string, unknown>) => !!s?.[conditionField] && s?.[conditionField] !== 'none' }
        : {}),
    },
  },
]

/* ── Reusable custom color field ── */
const customColorField = (conditionField: string) => ({
  name: 'customBackgroundColor',
  type: 'text' as const,
  label: { en: 'Custom Background Color (hex)', sk: 'Vlastná farba pozadia (hex)' },
  admin: {
    placeholder: '#FF5733',
    description: {
      en: 'Enter a hex color code (e.g. #FF5733)',
      sk: 'Zadajte hex kód farby (napr. #FF5733)',
    },
    condition: (_: unknown, siblingData: Record<string, unknown>) =>
      siblingData?.[conditionField] === 'custom',
  },
  validate: (
    value: string | null | undefined,
    { siblingData }: { siblingData: Record<string, unknown> },
  ) => {
    if (siblingData?.[conditionField] !== 'custom') return true
    if (!value) return 'Hex color is required when using custom background'
    if (!/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value)) {
      return 'Please enter a valid hex color (e.g. #FF5733 or #F53)'
    }
    return true
  },
})

/* ── Table Block ── */

export const Table: Block = {
  slug: 'table',
  imageURL: '/blocks/table.svg',
  interfaceName: 'TableBlock',
  labels: {
    singular: { en: 'Table', sk: 'Tabuľka' },
    plural: { en: 'Tables', sk: 'Tabuľky' },
  },
  admin: { group: { en: 'Text', sk: 'Text' } },
  fields: [
    /* ── Table-level settings ── */
    {
      type: 'collapsible',
      label: { en: 'Table Style', sk: 'Štýl tabuľky' },
      admin: { initCollapsed: false },
      fields: [
        /* Row 1: Table Background | Default Cell Padding | Default Row Height */
        {
          type: 'row',
          fields: [
            {
              name: 'tableBackgroundColor',
              type: 'select',
              label: { en: 'Table Background', sk: 'Pozadie tabuľky' },
              defaultValue: 'none',
              options: bgColorOptions,
              admin: { width: '50%' },
            },
            {
              name: 'tablePadding',
              type: 'select',
              label: { en: 'Default Cell Padding', sk: 'Predvolená výplň bunky' },
              defaultValue: 'default',
              options: paddingOptions,
              admin: {
                width: '25%',
                description: { en: 'Applied to all cells unless overridden by row or cell', sk: 'Platí pre všetky bunky, pokiaľ riadok alebo bunka nemá vlastnú výplň' },
              },
            },
            {
              name: 'tableRowHeight',
              type: 'select',
              label: { en: 'Default Row Height', sk: 'Predvolená výška riadku' },
              defaultValue: 'auto',
              options: heightOptions,
              admin: {
                width: '25%',
                description: { en: 'Applied to all rows unless overridden per row', sk: 'Platí pre všetky riadky, pokiaľ riadok nemá vlastnú výšku' },
              },
            },
          ],
        },
        /* Row 1b: Default Vertical Align | Default Horizontal Align */
        {
          type: 'row',
          fields: [
            {
              name: 'tableVerticalAlign',
              type: 'select',
              label: { en: 'Default Vertical Align', sk: 'Predvolené vertikálne zarovnanie' },
              options: verticalAlignOptions,
              admin: {
                width: '50%',
                isClearable: true,
                description: { en: 'Default: middle. Overridden per cell.', sk: 'Predvolené: stred. Prepísateľné na bunke.' },
              },
            },
            {
              name: 'tableHorizontalAlign',
              type: 'select',
              label: { en: 'Default Horizontal Align', sk: 'Predvolené horizontálne zarovnanie' },
              options: horizontalAlignOptions,
              admin: {
                width: '50%',
                isClearable: true,
                description: { en: 'Default: left. Overridden per cell.', sk: 'Predvolené: vľavo. Prepísateľné na bunke.' },
              },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'tableCustomBackgroundColor',
              type: 'text',
              label: { en: 'Custom Table Background (hex)', sk: 'Vlastné pozadie tabuľky (hex)' },
              admin: {
                width: '100%',
                placeholder: '#FF5733',
                condition: (_, siblingData) => siblingData?.tableBackgroundColor === 'custom',
              },
            },
          ],
        },
        /* Row 2: Table Outline | Border Width */
        {
          type: 'row',
          fields: [
            {
              name: 'tableOutline',
              type: 'select',
              label: { en: 'Table Outline', sk: 'Obrys tabuľky' },
              defaultValue: 'default',
              options: outlineColorOptions,
              admin: { width: '50%' },
            },
            {
              name: 'tableBorderWidth',
              type: 'select',
              label: { en: 'Border Width', sk: 'Šírka okraja' },
              defaultValue: 'thin',
              options: borderWidthOptions,
              admin: {
                width: '50%',
                condition: (_, siblingData) => siblingData?.tableOutline !== 'none',
              },
            },
          ],
        },
        /* Table Outer Border Sides */
        {
          type: 'collapsible',
          label: { en: 'Table Outer Border Sides', sk: 'Strany vonkajšieho okraja tabuľky' },
          admin: {
            initCollapsed: false,
            condition: (_, siblingData) =>
              siblingData?.tableOutline !== 'none' && siblingData?.tableBorderWidth !== 'none',
          },
          fields: [{ type: 'row', fields: borderSidesFields('table') }],
        },
        /* Row 3: Cell Border Color | Cell Border Width */
        {
          type: 'row',
          fields: [
            {
              name: 'cellBorderColor',
              type: 'select',
              label: { en: 'Cell Border Color', sk: 'Farba okraja bunky' },
              defaultValue: 'default',
              options: outlineColorOptions,
              admin: {
                width: '50%',
                condition: (_, siblingData) => siblingData?.tableOutline !== 'none',
              },
            },
            {
              name: 'cellBorderWidth',
              type: 'select',
              label: { en: 'Cell Border Width', sk: 'Šírka okraja bunky' },
              defaultValue: 'none',
              options: borderWidthOptions,
              admin: {
                width: '50%',
                condition: (_, siblingData) => siblingData?.tableOutline !== 'none',
              },
            },
          ],
        },
        /* Cell Border Sides */
        {
          type: 'collapsible',
          label: { en: 'Cell Border Sides', sk: 'Strany okraja buniek' },
          admin: {
            initCollapsed: false,
            condition: (_, siblingData) => siblingData?.tableOutline !== 'none' && siblingData?.cellBorderWidth !== 'none',
          },
          fields: [{ type: 'row', fields: borderSidesFields('cell') }],
        },
        /* Column Widths */
        {
          name: 'columnWidths',
          type: 'text',
          label: { en: 'Column Widths', sk: 'Šírky stĺpcov' },
          admin: {
            description: {
              en: 'Inputs auto-match your column count. 0 = auto. Last column fills if total < 100%.',
              sk: 'Vstupy sa automaticky prispôsobia počtu stĺpcov. 0 = auto.',
            },
            components: {
              Field: '@/blocks/Table/ColumnWidthsField#ColumnWidthsField',
            },
          },
        },
        /* Row 4: First row is header | Header Background */
        {
          type: 'row',
          fields: [
            {
              name: 'headerRow',
              type: 'checkbox',
              label: { en: 'First row is header', sk: 'Prvý riadok je hlavička' },
              defaultValue: true,
              admin: { width: '33%' },
            },
            {
              name: 'headerBackgroundColor',
              type: 'select',
              label: { en: 'Header Background', sk: 'Pozadie hlavičky' },
              defaultValue: 'primary',
              options: bgColorOptions,
              admin: {
                width: '33%',
                condition: (_, siblingData) => siblingData?.headerRow === true,
              },
            },
            {
              name: 'headerCustomBackgroundColor',
              type: 'text',
              label: { en: 'Custom Header Color (hex)', sk: 'Vlastná farba hlavičky (hex)' },
              admin: {
                width: '33%',
                placeholder: '#FF5733',
                condition: (_, siblingData) =>
                  siblingData?.headerRow === true &&
                  siblingData?.headerBackgroundColor === 'custom',
              },
              validate: (
                value: string | null | undefined,
                { siblingData }: { siblingData: Record<string, unknown> },
              ) => {
                if (siblingData?.headerBackgroundColor !== 'custom') return true
                if (!value) return 'Hex color is required'
                if (!/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value)) {
                  return 'Please enter a valid hex color (e.g. #FF5733)'
                }
                return true
              },
            },
          ],
        },
        /* Row 5: Striped rows | Enable column sorting */
        {
          type: 'row',
          fields: [
            {
              name: 'stripedRows',
              type: 'checkbox',
              label: { en: 'Striped rows', sk: 'Pruhované riadky' },
              defaultValue: false,
              admin: { width: '50%' },
            },
            {
              name: 'enableSorting',
              type: 'checkbox',
              label: { en: 'Enable column sorting', sk: 'Povoliť triedenie stĺpcov' },
              defaultValue: false,
              admin: { width: '50%' },
            },
          ],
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
              label: {
                en: 'Initial Sort Column (index)',
                sk: 'Počiatočný stĺpec triedenia (index)',
              },
              defaultValue: 0,
              min: 0,
              admin: {
                width: '50%',
                description: {
                  en: 'Column index to sort by initially (0 = first column)',
                  sk: 'Index stĺpca pre počiatočné triedenie (0 = prvý stĺpec)',
                },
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
              admin: { layout: 'horizontal', width: '50%' },
            },
          ],
        },
      ],
    },

    /* ── Rows ── */
    {
      name: 'rows',
      type: 'array',
      label: { en: 'Rows', sk: 'Riadky' },
      minRows: 1,
      fields: [
        /* ── Row-level settings ── */
        {
          type: 'collapsible',
          label: { en: 'Row Style', sk: 'Štýl riadku' },
          admin: { initCollapsed: true },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'isSectionHeader',
                  type: 'checkbox',
                  label: { en: 'Section header row', sk: 'Riadok hlavičky sekcie' },
                  defaultValue: false,
                  admin: {
                    width: '33%',
                    description: {
                      en: 'Renders as bold header (th) cells',
                      sk: 'Vykreslí sa ako tučné bunky hlavičky (th)',
                    },
                  },
                },
                {
                  name: 'rowBackgroundColor',
                  type: 'select',
                  label: { en: 'Row Background', sk: 'Pozadie riadku' },
                  defaultValue: 'none',
                  options: bgColorOptions,
                  admin: { width: '33%' },
                },
                {
                  name: 'rowOutline',
                  type: 'select',
                  label: { en: 'Row Outline', sk: 'Obrys riadku' },
                  defaultValue: 'none',
                  options: outlineColorOptions,
                  admin: { width: '33%' },
                },
              ],
            },
            customColorField('rowBackgroundColor'),
            {
              type: 'row',
              fields: [
                {
                  name: 'rowPadding',
                  type: 'select',
                  label: { en: 'Row Padding', sk: 'Výplň riadku' },
                  options: paddingOptions,
                  admin: {
                    width: '33%',
                    isClearable: true,
                    description: { en: 'Leave empty to inherit table padding', sk: 'Nechajte prázdne pre zdedenie výplne tabuľky' },
                  },
                },
                {
                  name: 'rowHeight',
                  type: 'select',
                  label: { en: 'Row Height', sk: 'Výška riadku' },
                  defaultValue: 'auto',
                  options: heightOptions,
                  admin: { width: '33%' },
                },
                {
                  name: 'rowBorderWidth',
                  type: 'select',
                  label: { en: 'Row Border Width', sk: 'Šírka okraja riadku' },
                  defaultValue: 'medium',
                  options: borderWidthOptions,
                  admin: {
                    width: '33%',
                    condition: (_, siblingData) =>
                      !!siblingData?.rowOutline && siblingData?.rowOutline !== 'none',
                  },
                },
              ],
            },
            {
              type: 'collapsible',
              label: { en: 'Row Border Sides', sk: 'Strany okraja riadku' },
              admin: {
                initCollapsed: false,
                condition: (_, siblingData) => !!siblingData?.rowOutline && siblingData?.rowOutline !== 'none',
              },
              fields: [{ type: 'row', fields: borderSidesFields('row', 'rowOutline') }],
            },
          ],
        },

        /* ── Cells ── */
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
              type: 'collapsible',
              label: { en: 'Cell Settings', sk: 'Nastavenia bunky' },
              admin: { initCollapsed: true },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'colSpan',
                      type: 'number',
                      label: { en: 'Column Span', sk: 'Rozsah stĺpcov' },
                      defaultValue: 1,
                      min: 1,
                      admin: { width: '25%' },
                    },
                    {
                      name: 'rowSpan',
                      type: 'number',
                      label: { en: 'Row Span', sk: 'Rozsah riadkov' },
                      defaultValue: 1,
                      min: 1,
                      admin: { width: '25%' },
                    },
                    {
                      name: 'verticalAlign',
                      type: 'select',
                      label: { en: 'Vertical Align', sk: 'Vertikálne zarovnanie' },
                      options: verticalAlignOptions,
                      admin: {
                        width: '25%',
                        isClearable: true,
                        description: { en: 'Default: middle', sk: 'Predvolené: stred' },
                      },
                    },
                    {
                      name: 'horizontalAlign',
                      type: 'select',
                      label: { en: 'Horizontal Align', sk: 'Horizontálne zarovnanie' },
                      options: horizontalAlignOptions,
                      admin: {
                        width: '25%',
                        isClearable: true,
                        description: { en: 'Default: left', sk: 'Predvolené: vľavo' },
                      },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'backgroundColor',
                      type: 'select',
                      label: { en: 'Background Color', sk: 'Farba pozadia' },
                      defaultValue: 'none',
                      options: bgColorOptions,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'cellPadding',
                      type: 'select',
                      label: { en: 'Cell Padding', sk: 'Výplň bunky' },
                      options: paddingOptions,
                      admin: {
                        width: '50%',
                        isClearable: true,
                        description: {
                          en: 'Leave empty to inherit row/table padding',
                          sk: 'Prepíše výplň riadku pre túto bunku',
                        },
                      },
                    },
                  ],
                },
                customColorField('backgroundColor'),
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'cellOutline',
                      type: 'select',
                      label: { en: 'Cell Outline', sk: 'Obrys bunky' },
                      defaultValue: 'none',
                      options: outlineColorOptions,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'cellBorderWidth',
                      type: 'select',
                      label: { en: 'Cell Border Width', sk: 'Šírka okraja bunky' },
                      defaultValue: 'medium',
                      options: borderWidthOptions,
                      admin: {
                        width: '50%',
                        condition: (_, siblingData) =>
                          !!siblingData?.cellOutline && siblingData?.cellOutline !== 'none',
                      },
                    },
                  ],
                },
                {
                  type: 'collapsible',
                  label: { en: 'Cell Border Sides', sk: 'Strany okraja bunky' },
                  admin: {
                    initCollapsed: false,
                    condition: (_, siblingData) => !!siblingData?.cellOutline && siblingData?.cellOutline !== 'none',
                  },
                  fields: [{ type: 'row', fields: borderSidesFields('cellOutline', 'cellOutline') }],
                },
              ],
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
