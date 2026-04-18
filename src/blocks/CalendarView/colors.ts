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

export function getEventTextColor(background: string): string {
  const normalized = background.trim()
  const hex = normalized.startsWith('#') ? normalized.slice(1) : normalized

  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16)
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
    return luminance > 0.6 ? '#111827' : '#FFFFFF'
  }

  return '#FFFFFF'
}
