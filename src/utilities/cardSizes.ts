import type { Field } from 'payload'

/** Size options shared across card blocks. Cards with images can include `original`. */
export const CARD_SIZE_OPTIONS = [
  { label: { en: 'Extra Small', sk: 'Extra malé' }, value: 'xs' },
  { label: { en: 'Small', sk: 'Malé' }, value: 'sm' },
  { label: { en: 'Medium (default)', sk: 'Stredné (predvolené)' }, value: 'md' },
  { label: { en: 'Large', sk: 'Veľké' }, value: 'lg' },
] as const

export const CARD_SIZE_ORIGINAL = {
  label: { en: 'Original (use image natural size)', sk: 'Originál (prirodzená veľkosť obrázka)' },
  value: 'original',
} as const

/** Generate a `size` select field for a card config. Pass `withOriginal: true` to include "original". */
export function cardSizeField(opts?: {
  defaultValue?: 'xs' | 'sm' | 'md' | 'lg' | 'original'
  withOriginal?: boolean
  description?: { en: string; sk: string }
}): Field {
  const { defaultValue = 'md', withOriginal = false, description } = opts || {}
  return {
    name: 'size',
    type: 'select',
    label: { en: 'Size', sk: 'Veľkosť' },
    defaultValue,
    options: withOriginal ? [...CARD_SIZE_OPTIONS, CARD_SIZE_ORIGINAL] : [...CARD_SIZE_OPTIONS],
    admin: description ? { description } : undefined,
  }
}

export type CardSize = 'xs' | 'sm' | 'md' | 'lg' | 'original'
