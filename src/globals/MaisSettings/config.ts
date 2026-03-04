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
    {
      name: 'bachelorProgramId',
      type: 'text',
      label: { en: 'Bachelor Programme ID', sk: 'ID bakalárskeho programu' },
      admin: {
        description: {
          en: 'MAIS zvolenyStudijnyProgramStudiaId for bachelor programme (e.g. 60572174)',
          sk: 'MAIS zvolenyStudijnyProgramStudiaId pre bakalársky program (napr. 60572174)',
        },
      },
    },
    {
      name: 'masterProgramId',
      type: 'text',
      label: { en: 'Master Programme ID', sk: 'ID inžinierskeho programu' },
      admin: {
        description: {
          en: 'MAIS zvolenyStudijnyProgramStudiaId for master programme (e.g. 60572217)',
          sk: 'MAIS zvolenyStudijnyProgramStudiaId pre inžiniersky program (napr. 60572217)',
        },
      },
    },
    {
      name: 'doctorateProgramId',
      type: 'text',
      label: { en: 'Doctorate Programme ID', sk: 'ID doktorandského programu' },
      admin: {
        description: {
          en: 'MAIS zvolenyStudijnyProgramStudiaId for doctorate programme (e.g. 61995660)',
          sk: 'MAIS zvolenyStudijnyProgramStudiaId pre doktorandský program (napr. 61995660)',
        },
      },
    },
    {
      name: 'winterPeriodId',
      type: 'text',
      label: { en: 'Winter Semester Period ID', sk: 'ID zimného semestra' },
      admin: {
        description: {
          en: 'MAIS zvoleneObdobieId for winter semester (e.g. 59680896 for ZS 2025/2026)',
          sk: 'MAIS zvoleneObdobieId pre zimný semester (napr. 59680896 pre ZS 2025/2026)',
        },
      },
    },
    {
      name: 'summerPeriodId',
      type: 'text',
      label: { en: 'Summer Semester Period ID', sk: 'ID letného semestra' },
      admin: {
        description: {
          en: 'MAIS zvoleneObdobieId for summer semester (e.g. 59681160 for LS 2025/2026)',
          sk: 'MAIS zvoleneObdobieId pre letný semester (napr. 59681160 pre LS 2025/2026)',
        },
      },
    },
  ],
}
