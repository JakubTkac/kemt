import type { Field, GroupField } from 'payload'

import deepMerge from '@/utilities/deepMerge'
import { linkableCollections } from '@/fields/linkCollections'
import { archiveSelectOptions } from '@/utilities/getCollectionUrl'

export type LinkAppearances = 'default' | 'outline'

export const appearanceOptions: Record<
  LinkAppearances,
  { label: Record<string, string>; value: string }
> = {
  default: {
    label: { en: 'Default', sk: 'Predvolený' },
    value: 'default',
  },
  outline: {
    label: { en: 'Outline', sk: 'Obrys' },
    value: 'outline',
  },
}

type LinkType = (options?: {
  appearances?: LinkAppearances[] | false
  disableLabel?: boolean
  defaultType?: 'reference' | 'custom'
  overrides?: Partial<GroupField>
}) => Field

export const link: LinkType = ({
  appearances,
  disableLabel = false,
  defaultType = 'reference',
  overrides = {},
} = {}) => {
  const linkResult: GroupField = {
    name: 'link',
    type: 'group',
    admin: {
      hideGutter: true,
    },
    fields: [
      {
        type: 'row',
        fields: [
          {
            name: 'type',
            type: 'radio',
            admin: {
              layout: 'horizontal',
              width: '50%',
            },
            defaultValue: defaultType,
            options: [
              {
                label: { en: 'Internal link', sk: 'Interný odkaz' },
                value: 'reference',
              },
              {
                label: { en: 'Archive Page', sk: 'Archívna stránka' },
                value: 'archive',
              },
              {
                label: { en: 'Custom URL', sk: 'Vlastná URL' },
                value: 'custom',
              },
            ],
          },
          {
            name: 'newTab',
            type: 'checkbox',
            admin: {
              style: {
                alignSelf: 'flex-end',
              },
              width: '50%',
            },
            label: { en: 'Open in new tab', sk: 'Otvoriť v novej karte' },
          },
        ],
      },
    ],
  }

  const linkTypes: Field[] = [
    {
      name: 'reference',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'reference',
      },
      label: { en: 'Document to link to', sk: 'Dokument na prepojenie' },
      relationTo: linkableCollections,
      required: true,
    },
    {
      name: 'archivePage',
      type: 'select',
      options: archiveSelectOptions,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'archive',
      },
      label: { en: 'Archive page', sk: 'Archívna stránka' },
    },
    {
      name: 'url',
      type: 'text',
      localized: true,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
      },
      label: { en: 'Custom URL', sk: 'Vlastná URL' },
      required: true,
    },
  ]

  if (!disableLabel) {
    linkTypes.map((linkType) => ({
      ...linkType,
      admin: {
        ...linkType.admin,
        width: '50%',
      },
    }))

    linkResult.fields.push({
      type: 'row',
      fields: [
        ...linkTypes,
        {
          name: 'label',
          type: 'text',
          admin: {
            width: '50%',
          },
          label: { en: 'Label', sk: 'Popis odkazu' },
          localized: true,
          required: true,
        },
      ],
    })
  } else {
    linkResult.fields = [...linkResult.fields, ...linkTypes]
  }

  if (appearances !== false) {
    let appearanceOptionsToUse = [appearanceOptions.default, appearanceOptions.outline]

    if (appearances) {
      appearanceOptionsToUse = appearances.map((appearance) => appearanceOptions[appearance])
    }

    linkResult.fields.push({
      name: 'appearance',
      type: 'select',
      admin: {
        description: {
          en: 'Choose how the link should be rendered.',
          sk: 'Vyberte, ako sa má odkaz zobrazovať.',
        },
      },
      defaultValue: 'default',
      options: appearanceOptionsToUse,
    })
  }

  return deepMerge(linkResult, overrides)
}
