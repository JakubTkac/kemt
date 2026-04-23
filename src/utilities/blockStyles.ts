import type React from 'react'

// variants
export const blockVariants = {
  none: {
    bg: '',
    text: 'text-foreground',
    card: 'text-foreground',
    linkStyle: undefined as React.CSSProperties | undefined,
    accent: 'border-primary',
    iconCircle: 'bg-primary',
    iconColor: 'text-foreground',
    title: 'text-foreground',
    footer: 'bg-primary text-foreground',
  },
  dark: {
    bg: 'bg-dark',
    text: 'text-white',
    card: 'bg-dark text-white',
    linkStyle: {
      '--richtext-link': 'var(--link-light)',
      '--richtext-link-hover': 'var(--link-light-hover)',
    } as React.CSSProperties,
    accent: 'border-primary',
    iconCircle: 'bg-primary',
    iconColor: 'text-primary',
    title: 'text-white',
    footer: 'bg-primary text-foreground',
  },
  primary: {
    bg: 'bg-primary',
    text: 'text-primary-foreground',
    card: 'bg-primary text-primary-foreground',
    linkStyle: {
      '--richtext-link': 'var(--link-on-primary)',
      '--richtext-link-hover': 'var(--link-on-primary-hover)',
    } as React.CSSProperties,
    accent: 'border-primary-foreground',
    iconCircle: 'bg-primary-foreground',
    iconColor: 'text-primary-foreground',
    title: 'text-primary-foreground',
    footer: 'bg-dark text-white',
  },
  primaryLight: {
    bg: 'bg-primary/20',
    text: 'text-foreground',
    card: 'bg-primary/20 text-foreground',
    linkStyle: undefined as React.CSSProperties | undefined,
    accent: 'border-primary',
    iconCircle: 'bg-primary',
    iconColor: 'text-foreground',
    title: 'text-foreground',
    footer: 'bg-primary text-foreground',
  },
  secondary: {
    bg: 'bg-secondary',
    text: 'text-foreground',
    card: 'bg-secondary text-foreground',
    linkStyle: undefined as React.CSSProperties | undefined,
    accent: 'border-primary',
    iconCircle: 'bg-primary',
    iconColor: 'text-foreground',
    title: 'text-foreground',
    footer: 'bg-primary text-foreground',
  },
  outline: {
    bg: 'bg-surface border-2 border-secondary',
    text: 'text-foreground',
    card: 'bg-surface text-foreground border-2 border-secondary',
    linkStyle: undefined as React.CSSProperties | undefined,
    accent: 'border-primary',
    iconCircle: 'bg-primary',
    iconColor: 'text-foreground',
    title: 'text-foreground',
    footer: 'bg-primary text-foreground',
  },
  outlinePrimary: {
    bg: 'bg-surface border-2 border-primary',
    text: 'text-foreground',
    card: 'bg-surface text-foreground border-2 border-primary',
    linkStyle: undefined as React.CSSProperties | undefined,
    accent: 'border-primary',
    iconCircle: 'bg-primary',
    iconColor: 'text-foreground',
    title: 'text-foreground',
    footer: 'bg-primary text-foreground',
  },
}

export type BlockVariant = keyof typeof blockVariants

export function getBlockVariant(variant?: string | null) {
  return blockVariants[(variant as BlockVariant) || 'dark'] || blockVariants.dark
}

export const styleOptions = [
  { label: { en: 'None', sk: 'Žiadny' }, value: 'none' },
  { label: { en: 'Dark', sk: 'Tmavý' }, value: 'dark' },
  { label: { en: 'Primary', sk: 'Primárny' }, value: 'primary' },
  { label: { en: 'Primary Light', sk: 'Svetlý primárny' }, value: 'primaryLight' },
  { label: { en: 'Secondary', sk: 'Sekundárny' }, value: 'secondary' },
  { label: { en: 'Outline', sk: 'Obrys' }, value: 'outline' },
  { label: { en: 'Outline Primary', sk: 'Obrys primárny' }, value: 'outlinePrimary' },
] as const

export const styleOptionsNoNone = styleOptions.filter((o) => o.value !== 'none')

export const buttonVariants = {
  dark: 'bg-dark text-white border border-dark hover:bg-dark-deep',
  primary: 'bg-primary text-primary-foreground border border-primary hover:bg-primary/90',
  primaryLight: 'bg-primary/20 text-foreground border border-primary/40 hover:bg-primary/30',
  secondary: 'bg-secondary text-foreground border border-secondary hover:bg-secondary/80',
  outline: 'bg-transparent text-foreground border border-foreground hover:bg-secondary',
  outlinePrimary: 'bg-transparent text-foreground border border-primary hover:bg-primary/10',
} as const

export type ButtonVariant = keyof typeof buttonVariants

export function getButtonVariant(variant?: string | null) {
  return buttonVariants[(variant as ButtonVariant) || 'outline'] || buttonVariants.outline
}
