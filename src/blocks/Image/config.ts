import type { Block } from 'payload'
import { ASPECT_RATIO_OPTIONS } from '@/utilities/imageSizing'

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
      filterOptions: {
        mimeType: { contains: 'image' },
      },
    },
    {
      name: 'sizeMode',
      type: 'select',
      label: { en: 'Size Mode', sk: 'Režim veľkosti' },
      defaultValue: 'original',
      required: true,
      options: [
        { label: { en: 'Original (natural size)', sk: 'Originál (prirodzená veľkosť)' }, value: 'original' },
        { label: { en: 'Fixed dimensions', sk: 'Pevné rozmery' }, value: 'fixed' },
        { label: { en: 'Aspect ratio', sk: 'Pomer strán' }, value: 'ratio' },
      ],
    },
    // ─── Original mode ───
    {
      name: 'maxWidth',
      type: 'number',
      label: { en: 'Max Width (px)', sk: 'Max. šírka (px)' },
      min: 1,
      admin: {
        condition: (_, sd) => sd?.sizeMode === 'original',
        description: {
          en: 'Optional cap so a huge upload doesn\'t blow out the layout.',
          sk: 'Voliteľný strop, aby veľký súbor nerozbil rozloženie.',
        },
      },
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
    // ─── Fit (fixed + ratio) ───
    {
      name: 'fit',
      type: 'select',
      label: { en: 'Fit', sk: 'Prispôsobenie' },
      defaultValue: 'crop',
      options: [
        { label: { en: 'Crop (use focal point)', sk: 'Orezať (použiť ohnisko)' }, value: 'crop' },
        { label: { en: 'Contain (no cropping)', sk: 'Vmestiť (bez orezania)' }, value: 'contain' },
      ],
      admin: {
        condition: (_, sd) => sd?.sizeMode === 'fixed' || sd?.sizeMode === 'ratio',
        description: {
          en: 'Crop fills the box and uses the media\'s focal point. Contain shows the whole image (may letterbox).',
          sk: 'Orezať vyplní rámček a použije ohnisko média. Vmestiť zobrazí celý obrázok (môže byť okraj).',
        },
      },
    },
    // ─── Alignment (always) ───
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
