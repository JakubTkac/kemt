import type { Block } from 'payload'

export const FileLink: Block = {
  slug: 'fileLink',
  interfaceName: 'FileLinkBlock',
  labels: {
    singular: 'File Link',
    plural: 'File Links',
  },
  fields: [
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'File',
    },
    {
      name: 'label',
      type: 'text',
      label: 'Label',
      localized: true,
      admin: {
        description: 'Override display name. Defaults to the file name if empty.',
      },
    },
    {
      name: 'fileInfo',
      type: 'text',
      label: 'File Info',
      admin: {
        description: 'e.g. "pdf, 786kB" — shown in parentheses after the label.',
      },
    },
  ],
}
