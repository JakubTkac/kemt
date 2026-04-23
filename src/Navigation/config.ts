import type { Field, GlobalConfig } from 'payload'
import { revalidateNavigation } from './hooks/revalidateNavigation'
import { archiveSelectOptions } from '@/utilities/getCollectionUrl'

/**
 * Field names for children at each depth level.
 * Each level must have a UNIQUE name to avoid Drizzle relation name
 * collisions in Payload's Postgres adapter.
 * Short names keep Postgres identifiers under the 63-char limit.
 */
const childFieldNames: Record<number, string> = {
  1: 'c1',
  2: 'c2',
  3: 'c3',
  4: 'c4',
  5: 'c5',
  6: 'c6',
  7: 'c7',
  8: 'c8',
  9: 'c9',
}

/**
 * Exported for use by utilities that need to resolve children
 * regardless of which depth-specific field name is used.
 */
export const NAV_CHILD_FIELD_NAMES = Object.values(childFieldNames)

/**
 * Generates navigation item fields for a given nesting depth.
 * Uses unique child field names per level to avoid DB relation conflicts.
 */
function createNavItemFields(currentDepth: number, maxDepth: number = 10): Field[] {
  const fields: Field[] = [
    {
      name: 'label',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'reference',
      options: [
        { label: { en: 'Page Reference', sk: 'Odkaz na stránku' }, value: 'reference' },
        { label: { en: 'Archive Page', sk: 'Archívna stránka' }, value: 'archive' },
        { label: { en: 'Custom URL', sk: 'Vlastná URL' }, value: 'custom' },
        { label: { en: 'Group (no link)', sk: 'Skupina (bez odkazu)' }, value: 'group' },
      ],
    },
    {
      name: 'page',
      type: 'relationship',
      relationTo: 'pages',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'reference',
      },
    },
    {
      name: 'archivePage',
      type: 'select',
      options: archiveSelectOptions,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'archive',
      },
    },
    {
      name: 'url',
      type: 'text',
      localized: true,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
      },
    },
    {
      name: 'newTab',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
      },
    },
  ]

  if (currentDepth < maxDepth) {
    const childName = childFieldNames[currentDepth]
    if (childName) {
      fields.push({
        name: childName,
        type: 'array',
        label: {
          en: `Submenu Items (Level ${currentDepth + 1})`,
          sk: `Podmenu (Úroveň ${currentDepth + 1})`,
        },
        fields: createNavItemFields(currentDepth + 1, maxDepth),
        admin: {
          initCollapsed: true,
        },
      })
    }
  }

  return fields
}

export const Navigation: GlobalConfig = {
  slug: 'main-navigation',
  dbName: 'nav',
  access: {
    read: () => true,
  },
  admin: {
    group: { en: 'Layout', sk: 'Rozloženie' },
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: { en: 'Navigation Items', sk: 'Položky navigácie' },
      fields: createNavItemFields(1, 10),
      maxRows: 12,
      admin: {
        initCollapsed: true,
      },
    },
  ],
  hooks: {
    afterChange: [revalidateNavigation],
  },
}
