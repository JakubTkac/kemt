export const locales = ['sk', 'en'] as const
export const defaultLocale = 'sk'
export type Locale = (typeof locales)[number]
