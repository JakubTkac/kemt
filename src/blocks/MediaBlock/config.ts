import type { Block } from 'payload'
import { ASPECT_RATIO_OPTIONS } from '@/utilities/imageSizing'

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
        { label: { en: 'Upload (Video)', sk: 'Nahranie (Video)' }, value: 'upload' },
        { label: { en: 'Embed (YouTube, Vimeo, ...)', sk: 'Vloženie (YouTube, Vimeo, ...)' }, value: 'embed' },
      ],
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { contains: 'video' },
      },
      admin: {
        condition: (_, sd) => !sd?.mediaType || sd?.mediaType === 'upload',
      },
    },
    {
      name: 'embedUrl',
      type: 'text',
      label: { en: 'Video URL', sk: 'URL videa' },
      admin: {
        condition: (_, sd) => sd?.mediaType === 'embed',
        description: {
          en: 'Paste a YouTube or Vimeo URL (e.g. https://www.youtube.com/watch?v=...)',
          sk: 'Vložte YouTube alebo Vimeo URL (napr. https://www.youtube.com/watch?v=...)',
        },
      },
    },
    {
      name: 'sizeMode',
      type: 'select',
      label: { en: 'Size Mode', sk: 'Režim veľkosti' },
      defaultValue: 'ratio',
      required: true,
      options: [
        { label: { en: 'Fixed dimensions', sk: 'Pevné rozmery' }, value: 'fixed' },
        { label: { en: 'Aspect ratio', sk: 'Pomer strán' }, value: 'ratio' },
      ],
    },
    // ─── Fixed mode ───
    {
      type: 'row',
      admin: { condition: (_, sd) => sd?.sizeMode === 'fixed' },
      fields: [
        {
          name: 'width',
          type: 'number',
          label: { en: 'Width (px)', sk: 'Šírka (px)' },
          min: 1,
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'height',
          type: 'number',
          label: { en: 'Height (px)', sk: 'Výška (px)' },
          min: 1,
          required: true,
          admin: { width: '50%' },
        },
      ],
    },
    // ─── Ratio mode ───
    {
      type: 'row',
      admin: { condition: (_, sd) => sd?.sizeMode === 'ratio' },
      fields: [
        {
          name: 'aspectRatio',
          type: 'select',
          label: { en: 'Aspect Ratio', sk: 'Pomer strán' },
          defaultValue: '16:9',
          options: ASPECT_RATIO_OPTIONS.map((o) => ({ label: o.label, value: o.value })),
          admin: { width: '50%' },
        },
        {
          name: 'widthPercent',
          type: 'number',
          label: { en: 'Width (% of container)', sk: 'Šírka (% kontajnera)' },
          defaultValue: 100,
          min: 10,
          max: 100,
          admin: { width: '50%', step: 5 },
        },
      ],
    },
    {
      name: 'customRatio',
      type: 'text',
      label: { en: 'Custom Ratio (W:H)', sk: 'Vlastný pomer (Š:V)' },
      admin: {
        condition: (_, sd) => sd?.sizeMode === 'ratio' && sd?.aspectRatio === 'custom',
        description: { en: 'e.g. 5:7', sk: 'napr. 5:7' },
      },
    },
    {
      name: 'fit',
      type: 'select',
      label: { en: 'Fit', sk: 'Prispôsobenie' },
      defaultValue: 'contain',
      options: [
        { label: { en: 'Contain (no cropping)', sk: 'Vmestiť (bez orezania)' }, value: 'contain' },
        { label: { en: 'Crop (fill the box)', sk: 'Orezať (vyplniť rámček)' }, value: 'crop' },
      ],
      admin: {
        description: {
          en: 'Most videos look correct with Contain. Use Crop only if you specifically want the video to fill the box.',
          sk: 'Väčšina videí vyzerá správne s Vmestiť. Orezať použite len ak chcete, aby video vyplnilo rámček.',
        },
      },
    },
    {
      name: 'alignment',
      type: 'select',
      label: { en: 'Alignment', sk: 'Zarovnanie' },
      defaultValue: 'center',
      options: [
        { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
        { label: { en: 'Center', sk: 'Na stred' }, value: 'center' },
        { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
      ],
    },
  ],
}
