import type { Block } from 'payload'
import { createBlockEditor } from '@/fields/blockLexical'
import { ASPECT_RATIO_OPTIONS } from '@/utilities/imageSizing'

export const ImageText: Block = {
  slug: 'imageText',
  imageURL: '/blocks/image-text.svg',
  interfaceName: 'ImageTextBlock',
  labels: {
    singular: { en: 'Image + Text', sk: 'Obrázok + Text' },
    plural: { en: 'Image + Text', sk: 'Obrázok + Text' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      required: true,
      filterOptions: {
        mimeType: { contains: 'image' },
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'imagePosition',
          type: 'select',
          label: { en: 'Image Position', sk: 'Pozícia obrázka' },
          defaultValue: 'left',
          options: [
            { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
            { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'imageMinWidth',
          type: 'number',
          label: { en: 'Image Column Width (%)', sk: 'Šírka stĺpca obrázka (%)' },
          defaultValue: 25,
          min: 10,
          max: 80,
          admin: {
            width: '50%',
            step: 5,
            description: {
              en: 'How much horizontal space the image column gets (10-80%).',
              sk: 'Koľko vodorovného priestoru zaberá stĺpec obrázka (10-80%).',
            },
          },
        },
      ],
    },
    {
      name: 'sizeMode',
      type: 'select',
      label: { en: 'Image Size Mode', sk: 'Režim veľkosti obrázka' },
      defaultValue: 'original',
      required: true,
      options: [
        { label: { en: 'Original (natural size)', sk: 'Originál (prirodzená veľkosť)' }, value: 'original' },
        { label: { en: 'Fixed dimensions', sk: 'Pevné rozmery' }, value: 'fixed' },
        { label: { en: 'Aspect ratio', sk: 'Pomer strán' }, value: 'ratio' },
      ],
    },
    // ─── Original ───
    {
      name: 'maxWidth',
      type: 'number',
      label: { en: 'Max Width (px)', sk: 'Max. šírka (px)' },
      min: 1,
      admin: {
        condition: (_, sd) => sd?.sizeMode === 'original',
        description: {
          en: 'Optional cap on natural size.',
          sk: 'Voliteľný strop na prirodzenú veľkosť.',
        },
      },
    },
    // ─── Fixed ───
    {
      type: 'row',
      admin: { condition: (_, sd) => sd?.sizeMode === 'fixed' },
      fields: [
        {
          name: 'imageWidth',
          type: 'number',
          label: { en: 'Width (px)', sk: 'Šírka (px)' },
          min: 1,
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'imageHeight',
          type: 'number',
          label: { en: 'Height (px)', sk: 'Výška (px)' },
          min: 1,
          required: true,
          admin: { width: '50%' },
        },
      ],
    },
    // ─── Ratio ───
    {
      type: 'row',
      admin: { condition: (_, sd) => sd?.sizeMode === 'ratio' },
      fields: [
        {
          name: 'aspectRatio',
          type: 'select',
          label: { en: 'Aspect Ratio', sk: 'Pomer strán' },
          defaultValue: '4:3',
          options: ASPECT_RATIO_OPTIONS.map((o) => ({ label: o.label, value: o.value })),
          admin: { width: '50%' },
        },
        {
          name: 'widthPercent',
          type: 'number',
          label: { en: 'Width (% of column)', sk: 'Šírka (% stĺpca)' },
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
      },
    },
    {
      name: 'content',
      type: 'richText',
      label: { en: 'Content', sk: 'Obsah' },
      localized: true,
      editor: createBlockEditor({ noInlineBlocks: true }),
    },
  ],
}
