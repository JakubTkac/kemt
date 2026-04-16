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
import { getRegisteredInlineBlocks } from '@/fields/inlineBlocksRegistry'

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

/* ── Default inline block exclusions ── */
const DEFAULT_INLINE_EXCLUDE_SLUGS = [
  'hero',           // Page-level layout only
  'content',        // Column layout wrapper
  'section',        // Layout wrapper with heading
  'gallery',        // Complex layout block
  'container',      // Layout wrapper
  'calendarView',   // Complex interactive calendar
  'articleListing', // Full archive page component
  'contactListing', // Full archive page component
  'subjectListing', // Full archive page component
]

/**
 * Blocks whose editors themselves contain inline blocks (nestedEditor: true).
 * These MUST be excluded from each other to prevent infinite recursion
 * in Payload's JSON schema / type generation.
 *
 * Blocks with noInlineBlocks (Table, Banner, cards, Form) are safe to
 * include everywhere because their editors contain only text formatting.
 *
 * Hierarchy:
 *   Top-level (Content, Section, Container, Hero) → ALL blocks
 *   Nested (Collapsible, ImageText)               → all EXCEPT each other
 *   Leaf (Table, Banner, cards, Form)              → text only, no inline blocks
 */
const BLOCKS_WITH_INLINE_EDITORS = [
  'collapsible',
  'imageText',
]

interface BlockEditorOptions {
  /** Heading sizes to enable. Default: ['h2','h3','h4'] */
  headings?: ('h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')[]
  /** Block slugs to exclude from inline blocks (added to default exclusions) */
  excludeInlineBlocks?: string[]
  /**
   * Mark this as a nested editor (inside a block that is itself inline-able).
   * Automatically excludes other editor-having blocks to prevent infinite
   * recursion in Payload's type generator. Leaf blocks (Image, FileLink, etc.)
   * remain available.
   */
  nestedEditor?: boolean
  /** Disable all inline blocks (keeps only InlineIcon) */
  noInlineBlocks?: boolean
  /** Extra features to add on top of the defaults */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extraFeatures?: FeatureProviderServer<any, any, any>[]
  /** Features to exclude by name (e.g. 'blockquote', 'horizontalRule') */
  exclude?: string[]
}

/**
 * Creates a Lexical editor with all standard features and inline blocks.
 *
 * By default, ALL registered blocks are available as inline blocks except
 * layout wrappers (hero, content, section, gallery, container) and
 * full-page components (calendarView, articleListing, contactListing, subjectListing).
 *
 * Usage:
 *   editor: createBlockEditor()                                              // all inline blocks
 *   editor: createBlockEditor({ headings: ['h1','h2','h3'] })               // custom headings
 *   editor: createBlockEditor({ excludeInlineBlocks: ['collapsible'] })      // exclude specific
 *   editor: createBlockEditor({ nestedEditor: true })                        // leaf blocks only (for blocks that are themselves inline)
 *   editor: createBlockEditor({ noInlineBlocks: true })                      // only InlineIcon
 *   editor: createBlockEditor({ exclude: ['horizontalRule'] })               // exclude features
 */
export function createBlockEditor(options?: BlockEditorOptions) {
  const {
    headings = ['h2', 'h3', 'h4'],
    excludeInlineBlocks = [],
    nestedEditor = false,
    noInlineBlocks = false,
    extraFeatures = [],
    exclude = [],
  } = options || {}

  const excludeSet = new Set(exclude.map((n) => n.toLowerCase()))

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const coreFeatures: FeatureProviderServer<any, any, any>[] = [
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

  const filteredFeatures = coreFeatures.filter((f) => {
    const name = (f as { key?: string }).key?.toLowerCase() ?? ''
    return !excludeSet.has(name)
  })

  filteredFeatures.push(...extraFeatures)

  // Use the features function form so inline blocks are resolved lazily.
  // This avoids circular dependencies: block configs import createBlockEditor,
  // and we need block configs for inline blocks. The function runs after all
  // modules have loaded, so getRegisteredInlineBlocks() returns the full set.
  return lexicalEditor({
    features: () => {
      let blocks: Block[] = [InlineIcon]

      if (!noInlineBlocks) {
        const inlineExcludeSet = new Set([
          ...DEFAULT_INLINE_EXCLUDE_SLUGS,
          ...excludeInlineBlocks,
          ...(nestedEditor ? BLOCKS_WITH_INLINE_EDITORS : []),
        ])
        const inlineBlocks = getRegisteredInlineBlocks().filter(
          (b) => !inlineExcludeSet.has(b.slug),
        )
        blocks = [InlineIcon, ...inlineBlocks]
      }

      return [...filteredFeatures, BlocksFeature({ blocks })]
    },
  })
}

/** Default block editor — all inline blocks, standard headings (h2-h4) */
export const blockLexical = createBlockEditor()
