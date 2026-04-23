export type SizeMode = 'original' | 'fixed' | 'ratio'
export type Fit = 'crop' | 'contain'

export const ASPECT_RATIO_OPTIONS = [
  { value: '1:1', label: '1:1 (square)' },
  { value: '4:3', label: '4:3' },
  { value: '3:2', label: '3:2' },
  { value: '16:9', label: '16:9 (widescreen)' },
  { value: '21:9', label: '21:9 (cinematic)' },
  { value: '4:5', label: '4:5 (portrait)' },
  { value: '3:4', label: '3:4 (portrait)' },
  { value: 'custom', label: 'Custom (W:H)' },
] as const

export function parseAspectRatio(input?: string | null): string {
  if (!input) return '16 / 9'
  const m = input.match(/^(\d+(?:\.\d+)?)\s*[:/]\s*(\d+(?:\.\d+)?)$/)
  if (!m) return '16 / 9'
  return `${m[1]} / ${m[2]}`
}

export function focalObjectPosition(focalX?: number | null, focalY?: number | null): string {
  const x = typeof focalX === 'number' ? focalX : 50
  const y = typeof focalY === 'number' ? focalY : 50
  return `${x}% ${y}%`
}

export function computeSizes(opts: {
  mode: SizeMode
  width?: number | null
  widthPercent?: number | null
}): string {
  const { mode, width, widthPercent } = opts
  if (mode === 'fixed' && width) {
    return `(max-width: ${width}px) 100vw, ${width}px`
  }
  if (mode === 'ratio') {
    const pct = Math.max(10, Math.min(100, widthPercent ?? 100))
    return pct === 100 ? '(max-width: 768px) 100vw, 100vw' : `(max-width: 768px) 100vw, ${pct}vw`
  }
  if (mode === 'original' && width) {
    return `(max-width: ${width}px) 100vw, ${width}px`
  }
  return '(max-width: 768px) 100vw, 100vw'
}

export function getModeStyles(opts: {
  mode: SizeMode
  width?: number | null
  height?: number | null
  widthPercent?: number | null
  aspectRatio?: string | null
  customRatio?: string | null
  maxWidth?: number | null
  fit?: Fit | null
  focalX?: number | null
  focalY?: number | null
}): {
  wrapperStyle: React.CSSProperties
  wrapperClassName: string
  imgStyle: React.CSSProperties
  imgClassName: string
} {
  const {
    mode,
    width,
    height,
    widthPercent,
    aspectRatio,
    customRatio,
    maxWidth,
    fit,
    focalX,
    focalY,
  } = opts

  if (mode === 'fixed' && width && height) {
    const objectFit = fit === 'contain' ? 'contain' : 'cover'
    return {
      wrapperStyle: {
        width: '100%',
        maxWidth: `${width}px`,
        aspectRatio: `${width} / ${height}`,
      },
      wrapperClassName: 'relative overflow-hidden',
      imgStyle: {
        objectFit,
        objectPosition: objectFit === 'cover' ? focalObjectPosition(focalX, focalY) : '50% 50%',
      },
      imgClassName: 'h-full w-full',
    }
  }

  if (mode === 'ratio') {
    const ratioStr = aspectRatio === 'custom' ? customRatio : aspectRatio
    const pct = Math.max(10, Math.min(100, widthPercent ?? 100))
    const objectFit = fit === 'contain' ? 'contain' : 'cover'
    return {
      wrapperStyle: { aspectRatio: parseAspectRatio(ratioStr), width: `${pct}%` },
      wrapperClassName: 'relative overflow-hidden',
      imgStyle: {
        objectFit,
        objectPosition: objectFit === 'cover' ? focalObjectPosition(focalX, focalY) : '50% 50%',
      },
      imgClassName: 'h-full w-full',
    }
  }

  return {
    wrapperStyle: maxWidth ? { maxWidth: `${maxWidth}px` } : {},
    wrapperClassName: '',
    imgStyle: {},
    imgClassName: 'h-auto w-full',
  }
}

export const ALIGNMENT_CLASSES: Record<string, string> = {
  left: 'mr-auto',
  center: 'mx-auto',
  right: 'ml-auto',
}
