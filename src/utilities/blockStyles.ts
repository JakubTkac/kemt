/**
 * Shared style variants for blocks.
 * Every block that supports dark/primary/secondary/outline uses these.
 * Pick only the keys your block needs: `blockVariants.dark.bg`, etc.
 */
export const blockVariants = {
  none: {
    bg: '',
    text: 'text-foreground',
    card: 'text-foreground',
    iconCircle: 'bg-primary',
    iconColor: 'text-white',
    title: 'text-foreground',
    footer: 'bg-primary text-foreground',
  },
  dark: {
    bg: 'bg-dark',
    text: 'text-white',
    card: 'bg-dark text-white',
    iconCircle: 'bg-primary',
    iconColor: 'text-white',
    title: 'text-white',
    footer: 'bg-primary text-foreground',
  },
  primary: {
    bg: 'bg-primary',
    text: 'text-primary-foreground',
    card: 'bg-primary text-primary-foreground',
    iconCircle: 'bg-primary-foreground',
    iconColor: 'text-primary',
    title: 'text-primary-foreground',
    footer: 'bg-dark text-white',
  },
  secondary: {
    bg: 'bg-secondary',
    text: 'text-foreground',
    card: 'bg-secondary text-foreground',
    iconCircle: 'bg-primary',
    iconColor: 'text-white',
    title: 'text-foreground',
    footer: 'bg-primary text-foreground',
  },
  outline: {
    bg: 'bg-surface border-2 border-secondary',
    text: 'text-foreground',
    card: 'bg-surface text-foreground border-2 border-secondary',
    iconCircle: 'bg-primary',
    iconColor: 'text-white',
    title: 'text-foreground',
    footer: 'bg-primary text-foreground',
  },
} as const

export type BlockVariant = keyof typeof blockVariants

export function getBlockVariant(variant?: string | null) {
  return blockVariants[(variant as BlockVariant) || 'dark'] || blockVariants.dark
}

/**
 * Shared style select field options — use in any block config.
 */
export const styleOptions = [
  { label: { en: 'None', sk: 'Žiadny' }, value: 'none' },
  { label: { en: 'Dark', sk: 'Tmavý' }, value: 'dark' },
  { label: { en: 'Primary', sk: 'Primárny' }, value: 'primary' },
  { label: { en: 'Secondary', sk: 'Sekundárny' }, value: 'secondary' },
  { label: { en: 'Outline', sk: 'Obrys' }, value: 'outline' },
] as const
