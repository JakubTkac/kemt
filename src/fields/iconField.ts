import type { SelectField } from 'payload'

/**
 * All available icons for block icon pickers.
 * When adding a new icon, add it here AND in src/components/Icon/index.tsx
 */
export const iconOptions = [
  // People & Community
  { label: { en: 'People', sk: 'Ľudia' }, value: 'users' },
  { label: { en: 'User', sk: 'Osoba' }, value: 'user' },
  { label: { en: 'Handshake', sk: 'Podanie rúk' }, value: 'handshake' },
  { label: { en: 'Heart', sk: 'Srdce' }, value: 'heart' },
  { label: { en: 'Accessibility', sk: 'Prístupnosť' }, value: 'accessibility' },

  // Education & Science
  { label: { en: 'Graduation Cap', sk: 'Promočný klobúk' }, value: 'graduationCap' },
  { label: { en: 'Book Open', sk: 'Otvorená kniha' }, value: 'bookOpen' },
  { label: { en: 'Flask', sk: 'Banka' }, value: 'flask' },
  { label: { en: 'Microscope', sk: 'Mikroskop' }, value: 'microscope' },
  { label: { en: 'Brain', sk: 'Mozog' }, value: 'brain' },
  { label: { en: 'Atom', sk: 'Atóm' }, value: 'atom' },
  { label: { en: 'Library', sk: 'Knižnica' }, value: 'library' },

  // Technology & Computing
  { label: { en: 'Monitor', sk: 'Monitor' }, value: 'monitor' },
  { label: { en: 'Code', sk: 'Kód' }, value: 'code' },
  { label: { en: 'Server', sk: 'Server' }, value: 'server' },
  { label: { en: 'Wifi', sk: 'Wifi' }, value: 'wifi' },
  { label: { en: 'CPU / Chip', sk: 'Procesor / Čip' }, value: 'cpu' },
  { label: { en: 'Database', sk: 'Databáza' }, value: 'database' },
  { label: { en: 'Shield', sk: 'Štít' }, value: 'shield' },

  // Communication
  { label: { en: 'Mail', sk: 'Mail' }, value: 'mail' },
  { label: { en: 'Phone', sk: 'Telefón' }, value: 'phone' },
  { label: { en: 'Message Circle', sk: 'Správa' }, value: 'messageCircle' },
  { label: { en: 'Megaphone', sk: 'Megafón' }, value: 'megaphone' },
  { label: { en: 'Globe', sk: 'Zemeguľa' }, value: 'globe' },

  // Achievement & Quality
  { label: { en: 'Trophy', sk: 'Trofej' }, value: 'trophy' },
  { label: { en: 'Award', sk: 'Ocenenie' }, value: 'award' },
  { label: { en: 'Star', sk: 'Hviezda' }, value: 'star' },
  { label: { en: 'Target', sk: 'Terč' }, value: 'target' },
  { label: { en: 'Trending Up', sk: 'Rastúci trend' }, value: 'trendingUp' },
  { label: { en: 'Chart Bar', sk: 'Stĺpcový graf' }, value: 'chartBar' },

  // Objects & Misc
  { label: { en: 'Calendar', sk: 'Kalendár' }, value: 'calendar' },
  { label: { en: 'Clock', sk: 'Hodiny' }, value: 'clock' },
  { label: { en: 'Map Pin', sk: 'Špendlík' }, value: 'mapPin' },
  { label: { en: 'Building', sk: 'Budova' }, value: 'building' },
  { label: { en: 'Briefcase', sk: 'Kufrík' }, value: 'briefcase' },
  { label: { en: 'Lightbulb', sk: 'Žiarovka' }, value: 'lightbulb' },
  { label: { en: 'Palette', sk: 'Paleta' }, value: 'palette' },
  { label: { en: 'Puzzle', sk: 'Puzzle' }, value: 'puzzle' },
  { label: { en: 'Settings', sk: 'Nastavenia' }, value: 'settings' },
  { label: { en: 'Link', sk: 'Odkaz' }, value: 'link' },
  { label: { en: 'External Link', sk: 'Externý odkaz' }, value: 'externalLink' },
  { label: { en: 'Download', sk: 'Sťahovanie' }, value: 'download' },
  { label: { en: 'File', sk: 'Súbor' }, value: 'file' },
  { label: { en: 'Image', sk: 'Obrázok' }, value: 'image' },
  { label: { en: 'Camera', sk: 'Fotoaparát' }, value: 'camera' },
  { label: { en: 'Video', sk: 'Video' }, value: 'video' },
] as const

export type IconName = (typeof iconOptions)[number]['value']

/**
 * Reusable icon select field for Payload blocks.
 * Usage: iconField({ name: 'icon', required: true })
 */
export function iconField(
  overrides?: Partial<SelectField> & { name?: string },
): SelectField {
  return {
    name: 'icon',
    type: 'select',
    label: { en: 'Icon', sk: 'Ikona' },
    options: [...iconOptions],
    ...overrides,
  } as SelectField
}
