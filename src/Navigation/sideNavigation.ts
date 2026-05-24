import type { GlobalConfig } from 'payload'
import { createNavItemFields } from './config'
import { revalidateSideNavigation } from './hooks/revalidateSideNavigation'

export const SideNavigation: GlobalConfig = {
  slug: 'side-navigation',
  dbName: 'side_nav',
  access: {
    read: () => true,
  },
  admin: {
    group: { en: 'Layout', sk: 'Rozlozenie' },
    description: {
      en: 'Separate navigation for the header menu. Supports up to 4 levels.',
      sk: 'Samostatna navigacia pre menu v hlavicke. Podporuje najviac 4 urovne.',
    },
    components: {
      elements: {
        beforeDocumentControls: ['@/Navigation/CopyMainNavigationButton'],
      },
    },
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: { en: 'Navigation Items', sk: 'Polozky navigacie' },
      fields: createNavItemFields(1, 4),
      maxRows: 12,
      admin: {
        initCollapsed: true,
        description: {
          en: 'Use the same item types as main navigation. For copying from main navigation, use the planned admin action rather than editing page navigation.',
          sk: 'Pouziva rovnake typy poloziek ako hlavna navigacia. Kopirovanie z hlavnej navigacie bude riesene samostatnou admin akciou.',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateSideNavigation],
  },
}
