import type { GlobalConfig } from 'payload'
import { authenticated } from '../../access/authenticated'

export const MaisSettings: GlobalConfig = {
  slug: 'mais-settings',
  label: { en: 'MAIS Settings', sk: 'MAIS Nastavenia' },
  access: {
    read: authenticated,
    update: authenticated,
  },
  admin: {
    group: { en: 'Settings', sk: 'Nastavenia' },
  },
  fields: [
    {
      name: 'facultyId',
      type: 'text',
      label: { en: 'Faculty ID', sk: 'ID fakulty' },
      admin: {
        description: {
          en: 'MAIS zvolenaFakultaId (e.g. 6878 for FEI)',
          sk: 'MAIS zvolenaFakultaId (napr. 6878 pre FEI)',
        },
      },
    },
    {
      name: 'departmentId',
      type: 'text',
      label: { en: 'Department ID', sk: 'ID pracoviska' },
      admin: {
        description: {
          en: 'MAIS zvolenePracoviskoId (e.g. 7046 for KPS)',
          sk: 'MAIS zvolenePracoviskoId (napr. 7046 pre KPS)',
        },
      },
    },
    {
      name: 'academicYearId',
      type: 'text',
      label: { en: 'Academic Year ID', sk: 'ID akademického roka' },
      admin: {
        description: {
          en: 'MAIS zvolenyAkademickyRokId (changes every year)',
          sk: 'MAIS zvolenyAkademickyRokId (mení sa každý rok)',
        },
      },
    },
  ],
}
