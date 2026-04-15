import resolveConfig from 'tailwindcss/resolveConfig'
import tailwindConfig from '../../../tailwind.config.mjs'

const fullConfig = resolveConfig(tailwindConfig)
const tw = fullConfig.theme.colors as unknown as Record<string, string | Record<string, string>>

function resolveColor(token: string | Record<string, string>): string {
  if (typeof token === 'string') return token
  if (token && 'DEFAULT' in token) return token.DEFAULT
  return ''
}

function lightenHex(hex: string, pct: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const adj = (c: number) => Math.min(255, Math.round(c + (255 - c) * pct))
  const r = adj((n >> 16) & 0xff)
  const g = adj((n >> 8) & 0xff)
  const b = adj(n & 0xff)
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

function darkenHex(hex: string, pct: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const adj = (c: number) => Math.max(0, Math.round(c * (1 - pct)))
  const r = adj((n >> 16) & 0xff)
  const g = adj((n >> 8) & 0xff)
  const b = adj(n & 0xff)
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

const primary   = resolveColor(tw.primary)
const secondary = resolveColor(tw.secondary)
const dark      = resolveColor(tw.dark)

export const rowHoverBgMap: Record<string, string> = {
  primary:      lightenHex(primary,   0.15),
  primaryLight: lightenHex(primary,   0.70),
  secondary:    darkenHex(secondary,  0.15),
  dark:         lightenHex(dark,      0.30),
}
