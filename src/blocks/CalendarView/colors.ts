import type { Event } from '@/payload-types'
import resolveConfig from 'tailwindcss/resolveConfig'
import tailwindConfig from '../../../tailwind.config.mjs'

const fullConfig = resolveConfig(tailwindConfig)
const colors = fullConfig.theme.colors as unknown as Record<string, string | Record<string, string>>

function resolve(token: string | Record<string, string>): string {
  if (typeof token === 'string') return token
  if (token && 'DEFAULT' in token) return token.DEFAULT
  return ''
}

export const EVENT_COLOR_MAP: Record<string, string> = {
  primary: resolve(colors.primary),
  dark: resolve(colors.dark),
  lightGray: resolve(colors.secondary),
  red: resolve(colors.red),
  blue: resolve(colors.blue),
  green: resolve(colors.green),
  purple: resolve(colors.purple),
  pink: resolve(colors.pink),
}

export function getEventColor(event: Event): string {
  if (event.color === 'custom' && event.customColor) return event.customColor
  return EVENT_COLOR_MAP[event.color || 'primary'] || EVENT_COLOR_MAP.primary
}
