import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  imageURL: '/blocks/media.svg',
  interfaceName: 'MediaBlock',
  labels: {
    singular: { en: 'Media', sk: 'Médiá' },
    plural: { en: 'Media Blocks', sk: 'Mediálne bloky' },
  },
  admin: { group: { en: 'Media & Files', sk: 'Médiá a súbory' } },
  fields: [
    {
      name: 'mediaType',
      type: 'select',
      label: { en: 'Media Type', sk: 'Typ média' },
      defaultValue: 'upload',
      options: [
        { label: { en: 'Upload (Image / Video)', sk: 'Nahranie (Obrázok / Video)' }, value: 'upload' },
        { label: { en: 'Embed (YouTube, Vimeo, ...)', sk: 'Vloženie (YouTube, Vimeo, ...)' }, value: 'embed' },
      ],
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (_, siblingData) => !siblingData?.mediaType || siblingData?.mediaType === 'upload',
      },
    },
    {
      name: 'embedUrl',
      type: 'text',
      label: { en: 'Video URL', sk: 'URL videa' },
      admin: {
        condition: (_, siblingData) => siblingData?.mediaType === 'embed',
        description: {
          en: 'Paste a YouTube or Vimeo URL (e.g. https://www.youtube.com/watch?v=...)',
          sk: 'Vložte YouTube alebo Vimeo URL (napr. https://www.youtube.com/watch?v=...)',
        },
      },
    },
  ],
}
