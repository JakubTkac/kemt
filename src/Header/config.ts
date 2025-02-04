// config.ts
import type { GlobalConfig, Field } from 'payload'
import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

/**
 * Third-level navigation: Only a link.
 * Using "j" as the array name for third-level items.
 */
const thirdLevelArrayField: Field = {
  name: 'j', // was "terItems"
  type: 'array',
  fields: [
    link({
      appearances: false,
    }),
  ],
}

/**
 * Second-level navigation:
 * Each item includes a link and an optional nested third-level group.
 */
const secondLevelFields: Field[] = [
  // Second-level main link:
  link({
    appearances: false,
  }),
  // Optional third-level navigation wrapped in a group:
  {
    name: 't', // was "terGroup"
    type: 'group',
    fields: [thirdLevelArrayField],
  },
]

/**
 * The array that holds the second-level nav items.
 */
const secondLevelArrayField: Field = {
  name: 'i', // was "secItems"
  type: 'array',
  fields: secondLevelFields,
}

/**
 * Top-level navigation:
 * Each top-level item has a main link and an optional second-level nav wrapped in a group.
 */
export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'n', // was "nav"
      type: 'array',
      fields: [
        // Top-level link:
        link({
          appearances: false,
        }),
        // Optional second-level navigation wrapped in a group:
        {
          name: 's', // was "secGroup"
          type: 'group',
          fields: [secondLevelArrayField],
        },
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
