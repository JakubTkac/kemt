import type { Block } from 'payload'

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
          en: 'Google Maps place search (e.g. "FEI TUKE Košice"). When set, shows place card with name, address, and rating. Overrides coordinates.',
          sk: 'Vyhľadávanie miesta v Google Maps (napr. "FEI TUKE Košice"). Keď je nastavené, zobrazí kartu miesta s názvom, adresou a hodnotením. Prepíše súradnice.',
        },
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'width',
          type: 'number',
          label: { en: 'Width (px)', sk: 'Šírka (px)' },
          min: 100,
          admin: {
            width: '33%',
            description: {
              en: 'Custom display width. Leave empty for full width.',
              sk: 'Vlastná šírka zobrazenia. Nechajte prázdne pre plnú šírku.',
            },
          },
        },
        {
          name: 'height',
          type: 'number',
          label: { en: 'Height (px)', sk: 'Výška (px)' },
          defaultValue: 600,
          min: 300,
          max: 1000,
          admin: {
            width: '33%',
            description: {
              en: 'Map height in pixels (300-1000)',
              sk: 'Výška mapy v pixeloch (300-1000)',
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
          admin: { width: '33%' },
        },
      ],
    },
  ],
}
