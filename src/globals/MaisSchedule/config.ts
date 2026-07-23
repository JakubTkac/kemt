// globals/MaisSchedule/config.ts
import type { GlobalConfig } from 'payload'
import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { revalidateMaisSchedule } from '@/globals/MaisSchedule/hooks/revalidateMaisSchedule'

export const MaisSchedule: GlobalConfig = {
  slug: 'mais-schedule',
  access: {
    read: authenticatedOrPublished,
    update: authenticated,
  },
  fields: [
    {
      name: 'akcia',
      type: 'text',
      label: 'Akcia',
      required: true,
    },
    {
      name: 'reportFormat',
      type: 'text',
      label: 'Report Format',
      required: true,
    },
    {
      name: 'searchRadio',
      type: 'text',
      label: 'Search Radio',
      required: true,
    },
    {
      name: 'typRadio',
      type: 'text',
      label: 'Typ Radio',
      required: true,
    },
    {
      name: 'zvolenaFakultaId',
      type: 'text',
      label: 'Zvolena Fakulta ID',
      required: true,
    },
    {
      name: 'zvoleneObdobieId',
      type: 'text',
      label: 'Zvolene Obdobie ID',
      required: true,
    },
    {
      name: 'zvolenePracoviskoId',
      type: 'text',
      label: 'Zvolene Pracovisko ID',
      required: true,
    },
  ],
  hooks: {
    afterChange: [revalidateMaisSchedule],
  },
}

export default MaisSchedule
