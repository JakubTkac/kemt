import type { Block } from 'payload'

export const Image: Block = {
  slug: 'image',
  imageURL: '/blocks/image.svg',
  interfaceName: 'ImageBlock',
  labels: {
    singular: { en: 'Image', sk: 'Obrázok' },
    plural: { en: 'Images', sk: 'Obrázky' },
  },
  admin: { group: { en: 'Media & Files', sk: 'Médiá a súbory' } },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'size',
      type: 'select',
      label: { en: 'Display Size', sk: 'Veľkosť zobrazenia' },
      defaultValue: 'full',
      options: [
        { label: { en: 'Full Width', sk: 'Celá šírka' }, value: 'full' },
        { label: { en: 'Large (1400px)', sk: 'Veľký (1400px)' }, value: 'large' },
        { label: { en: 'Medium (900px)', sk: 'Stredný (900px)' }, value: 'medium' },
        { label: { en: 'Small (600px)', sk: 'Malý (600px)' }, value: 'small' },
      ],
    },
    {
      name: 'focalX',
      type: 'number',
      label: { en: 'Focal Point X (%)', sk: 'Ohnisko X (%)' },
      min: 0,
      max: 100,
      admin: {
        description: {
          en: 'Override horizontal focal point (0 = left, 50 = center, 100 = right). Leave empty to use the value from media library.',
          sk: 'Prepísať horizontálne ohnisko (0 = vľavo, 50 = stred, 100 = vpravo). Nechajte prázdne pre hodnotu z knižnice médií.',
        },
        width: '50%',
      },
    },
    {
      name: 'focalY',
      type: 'number',
      label: { en: 'Focal Point Y (%)', sk: 'Ohnisko Y (%)' },
      min: 0,
      max: 100,
      admin: {
        description: {
          en: 'Override vertical focal point (0 = top, 50 = center, 100 = bottom). Leave empty to use the value from media library.',
          sk: 'Prepísať vertikálne ohnisko (0 = hore, 50 = stred, 100 = dole). Nechajte prázdne pre hodnotu z knižnice médií.',
        },
        width: '50%',
      },
    },
  ],
}
