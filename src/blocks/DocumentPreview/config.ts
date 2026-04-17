import type { Block } from 'payload'

export const DocumentPreview: Block = {
  slug: 'documentPreview',
  imageURL: '/blocks/document-preview.svg',
  interfaceName: 'DocumentPreviewBlock',
  labels: {
    singular: { en: 'Document Preview', sk: 'Náhľad dokumentu' },
    plural: { en: 'Document Previews', sk: 'Náhľady dokumentov' },
  },
  admin: { group: { en: 'Media & Files', sk: 'Médiá a súbory' } },
  fields: [
    {
      name: 'documents',
      type: 'array',
      label: { en: 'Documents', sk: 'Dokumenty' },
      minRows: 1,
      fields: [
        {
          name: 'file',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: { en: 'PDF File', sk: 'PDF súbor' },
          filterOptions: {
            mimeType: { contains: 'pdf' },
          },
          admin: {
            description: {
              en: 'Upload the PDF document',
              sk: 'Nahrajte PDF dokument',
            },
          },
        },
        {
          name: 'preview',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Preview Image', sk: 'Náhľadový obrázok' },
          filterOptions: {
            mimeType: { contains: 'image' },
          },
          admin: {
            description: {
              en: 'Upload a screenshot/image of the first page. If empty, a generic PDF icon will be shown.',
              sk: 'Nahrajte snímku/obrázok prvej strany. Ak je prázdne, zobrazí sa generická ikona PDF.',
            },
          },
        },
        {
          name: 'label',
          type: 'text',
          label: { en: 'Label', sk: 'Popis' },
          localized: true,
          admin: {
            description: {
              en: 'Optional label shown below the preview. Defaults to the file name.',
              sk: 'Voliteľný popis zobrazený pod náhľadom. Predvolene sa použije názov súboru.',
            },
          },
        },
      ],
    },
    {
      name: 'columns',
      type: 'select',
      label: { en: 'Columns', sk: 'Stĺpce' },
      defaultValue: '3',
      options: [
        { label: { en: '2 Columns', sk: '2 stĺpce' }, value: '2' },
        { label: { en: '3 Columns', sk: '3 stĺpce' }, value: '3' },
        { label: { en: '4 Columns', sk: '4 stĺpce' }, value: '4' },
      ],
      admin: { width: '50%' },
    },
  ],
}
