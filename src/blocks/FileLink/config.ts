import type { Block } from 'payload'

export const FileLink: Block = {
  slug: 'fileLink',
  imageURL: '/blocks/filelink.svg',
  interfaceName: 'FileLinkBlock',
  labels: {
    singular: { en: 'File Link', sk: 'Odkaz na súbor' },
    plural: { en: 'File Links', sk: 'Odkazy na súbory' },
  },
  admin: { group: { en: 'Media & Files', sk: 'Médiá a súbory' } },
  fields: [
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: { en: 'File', sk: 'Súbor' },
    },
    {
      name: 'label',
      type: 'text',
      label: { en: 'Label', sk: 'Popis' },
      localized: true,
      admin: {
        description: {
          en: 'Override display name. Defaults to the file name if empty.',
          sk: 'Prepísanie zobrazovaného názvu. Ak je prázdne, použije sa názov súboru.',
        },
      },
    },
    {
      name: 'fileInfo',
      type: 'text',
      label: { en: 'File Info', sk: 'Info o súbore' },
      admin: {
        description: {
          en: 'e.g. "pdf, 786kB" — shown in parentheses after the label.',
          sk: 'napr. "pdf, 786kB" — zobrazí sa v zátvorkách za popisom.',
        },
        width: '50%',
      },
    },
    {
      name: 'icon',
      type: 'select',
      label: { en: 'Icon', sk: 'Ikona' },
      defaultValue: 'document',
      options: [
        { label: { en: 'Document', sk: 'Dokument' }, value: 'document' },
        { label: { en: 'Arrow', sk: 'Šípka' }, value: 'arrow' },
        { label: { en: 'Download', sk: 'Stiahnutie' }, value: 'download' },
        { label: { en: 'External Link', sk: 'Externý odkaz' }, value: 'externalLink' },
      ],
      admin: { width: '50%' },
    },
  ],
}
