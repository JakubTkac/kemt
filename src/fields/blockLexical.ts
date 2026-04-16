import type { Block } from 'payload'
import resolveConfig from 'tailwindcss/resolveConfig'
import tailwindConfig from '../../tailwind.config.mjs'
import {
  AlignFeature,
  BlockquoteFeature,
  BlocksFeature,
  BoldFeature,
  ChecklistFeature,
  // EXPERIMENTAL_TableFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  IndentFeature,
  InlineCodeFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  RelationshipFeature,
  StrikethroughFeature,
  SubscriptFeature,
  SuperscriptFeature,
  UnderlineFeature,
  UnorderedListFeature,
  TextStateFeature,
  defaultColors,
  lexicalEditor,
  type FeatureProviderServer,
} from '@payloadcms/richtext-lexical'
import { linkableCollections } from '@/fields/linkCollections'
import { InlineIcon } from '@/blocks/InlineIcon/config'

/* ── Resolve Tailwind tokens at build time for admin editor ── */
const fullConfig = resolveConfig(tailwindConfig)
const twColors = fullConfig.theme.colors as unknown as Record<
  string,
  string | Record<string, string>
>
const twFontSize = fullConfig.theme.fontSize as unknown as Record<
  string,
  [string, { lineHeight: string }]
>

function resolveColor(token: string | Record<string, string>): string {
  if (typeof token === 'string') return token
  if (token && 'DEFAULT' in token) return token.DEFAULT
  return ''
}

function remToPx(rem: string): string {
  return Math.round(parseFloat(rem) * 16) + 'px'
}

function fsEntry(token: string) {
  const rem = twFontSize[token]?.[0] || '1rem'
  return { rem, label: `${remToPx(rem)} · ${token}` }
}

// Order matters — this is the order shown in the admin dropdown
const fsSizeTokens = [
  'block-xs', 'block-sm', 'block-base', 'block-md',
  'block-lg', 'block-xl', 'block-2xl', 'block-3xl',
  'block-4xl', 'block-5xl', 'block-6xl', 'block-7xl',
] as const

const twFontSizeState = Object.fromEntries(
  fsSizeTokens.map((token) => {
    const { rem, label } = fsEntry(token)
    const key = `size-${token.replace('block-', '')}`
    return [key, { label, css: { 'font-size': rem } }]
  }),
)

const tw = {
  primary: resolveColor(twColors.primary),
  primaryLight: `color-mix(in srgb, ${resolveColor(twColors.primary)} 40%, transparent)`,
  secondary: resolveColor(twColors.secondary),
  dark: resolveColor(twColors.dark),
}

interface BlockEditorOptions {
  /** Heading sizes to enable. Default: ['h2','h3','h4'] */
  headings?: ('h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')[]
  /** Inline block configs to nest inside the editor */
  inlineBlocks?: Block[]
  /** Extra features to add on top of the defaults */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extraFeatures?: FeatureProviderServer<any, any, any>[]
  /** Features to exclude by name (e.g. 'blockquote', 'horizontalRule') */
  exclude?: string[]
}

/**
 * Creates a Lexical editor with all standard features.
 * Every block should use this instead of defining its own editor.
 *
 * Usage:
 *   editor: createBlockEditor()                             // default
 *   editor: createBlockEditor({ headings: ['h1','h2','h3'] }) // hero
 *   editor: createBlockEditor({ inlineBlocks: [Image, FileLink] })
 *   editor: createBlockEditor({ exclude: ['horizontalRule'] })
 */
export function createBlockEditor(options?: BlockEditorOptions) {
  const {
    headings = ['h2', 'h3', 'h4'],
    inlineBlocks,
    extraFeatures = [],
    exclude = [],
  } = options || {}

  const excludeSet = new Set(exclude.map((n) => n.toLowerCase()))

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allFeatures: FeatureProviderServer<any, any, any>[] = [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: headings }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    StrikethroughFeature(),
    SuperscriptFeature(),
    SubscriptFeature(),
    InlineCodeFeature(),
    TextStateFeature({
      state: {
        // 22px (block-22) = default — clear button restores it. Scale down ↓ and up ↑.
        // Values resolved from tailwind.config.mjs at build time (admin doesn't have CSS vars).
        // Frontend rendering uses CSS vars via textStateCss in RichText/index.tsx.
        fontSize: twFontSizeState,
        color: {
          ...defaultColors.text,
          'brand-primary': { label: 'Primary', css: { color: tw.primary } },
          'brand-primary-light': { label: 'Primary Light', css: { color: tw.primaryLight } },
          'brand-secondary': { label: 'Secondary', css: { color: tw.secondary } },
          'brand-dark': { label: 'Dark', css: { color: tw.dark } },
        },
        background: {
          ...defaultColors.background,
          'brand-primary': { label: 'Primary', css: { 'background-color': tw.primary } },
          'brand-primary-light': { label: 'Primary Light', css: { 'background-color': tw.primaryLight } },
          'brand-secondary': { label: 'Secondary', css: { 'background-color': tw.secondary } },
          'brand-dark': { label: 'Dark', css: { 'background-color': tw.dark } },
        },
      },
    }),
    UnorderedListFeature(),
    OrderedListFeature(),
    ChecklistFeature(),
    AlignFeature(),
    IndentFeature(),
    BlockquoteFeature(),
    HorizontalRuleFeature(),
    RelationshipFeature(),
    // EXPERIMENTAL_TableFeature(), // disabled — breaks other features silently
    LinkFeature({ enabledCollections: linkableCollections }),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ]

  const features = allFeatures.filter((f) => {
    const name = (f as { key?: string }).key?.toLowerCase() ?? ''
    return !excludeSet.has(name)
  })

  // InlineIcon is always available; additional inlineBlocks are per-editor
  const blocks = [InlineIcon, ...(inlineBlocks || [])]
  features.push(BlocksFeature({ blocks }))

  features.push(...extraFeatures)

  return lexicalEditor({ features })
}

/** Default block editor — no inline blocks, standard headings (h2-h4) */
export const blockLexical = createBlockEditor()
