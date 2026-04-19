import type { Block } from 'payload'
import { ASPECT_RATIO_OPTIONS } from '@/utilities/imageSizing'

export const Map: Block = {
  slug: 'map',
  imageURL: '/blocks/map.svg',
  interfaceName: 'MapBlock',
  labels: {
    singular: { en: 'Map', sk: 'Mapa' },
    plural: { en: 'Maps', sk: 'Mapy' },
  },
  admin: { group: { en: 'Media & Files', sk: 'Médiá a súbory' } },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'latitude',
          type: 'number',
          required: true,
          label: { en: 'Latitude', sk: 'Zemepisná šírka' },
          defaultValue: 48.7313,
          admin: {
            description: { en: 'e.g. 48.7313 for TUKE', sk: 'napr. 48.7313 pre TUKE' },
            width: '50%',
            step: 0.0001,
          },
        },
        {
          name: 'longitude',
          type: 'number',
          required: true,
          label: { en: 'Longitude', sk: 'Zemepisná dĺžka' },
          defaultValue: 21.2453,
          admin: {
            description: { en: 'e.g. 21.2453 for TUKE', sk: 'napr. 21.2453 pre TUKE' },
            width: '50%',
            step: 0.0001,
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'zoom',
          type: 'number',
          label: { en: 'Zoom Level', sk: 'Úroveň priblíženia' },
          defaultValue: 16,
          min: 1,
          max: 21,
          admin: {
            width: '50%',
            description: {
              en: '1 = world view, 16 = street level, 21 = max zoom',
              sk: '1 = pohľad na svet, 16 = úroveň ulice, 21 = maximálne priblíženie',
            },
          },
        },
        {
          name: 'mapType',
          type: 'select',
          label: { en: 'Map Type', sk: 'Typ mapy' },
          defaultValue: 'roadmap',
          options: [
            { label: { en: 'Road Map', sk: 'Cestná mapa' }, value: 'roadmap' },
            { label: { en: 'Satellite', sk: 'Satelit' }, value: 'satellite' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'markerLabel',
      type: 'text',
      label: { en: 'Marker Label', sk: 'Popis značky' },
      localized: true,
      admin: {
        description: {
          en: 'Text shown on the map marker and used as iframe title (optional)',
          sk: 'Text zobrazený na značke mapy a použitý ako titulok iframe (voliteľné)',
        },
      },
    },
    {
      name: 'placeQuery',
      type: 'text',
      label: { en: 'Place Search Query', sk: 'Vyhľadávanie miesta' },
      admin: {
        description: {
          en: 'Google Maps place search (e.g. "FEI TUKE Košice"). Overrides coordinates.',
          sk: 'Vyhľadávanie miesta v Google Maps (napr. "FEI TUKE Košice"). Prepíše súradnice.',
        },
      },
    },
    {
      name: 'deferLoad',
      type: 'checkbox',
      label: { en: 'Defer map loading (click to load)', sk: 'Odložiť načítanie mapy (kliknutím načítať)' },
      defaultValue: false,
      admin: {
        description: {
          en: 'When enabled, the map shows a placeholder on all devices. Users click to load the interactive map.',
          sk: 'Keď je zapnuté, mapa zobrazí zástupcu na všetkých zariadeniach. Používatelia kliknú na načítanie interaktívnej mapy.',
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
          min: 100,
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'height',
          type: 'number',
          label: { en: 'Height (px)', sk: 'Výška (px)' },
          min: 100,
          required: true,
          defaultValue: 600,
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
