import type { Block, Field } from 'payload'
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
import { ButtonLink as ButtonLinkBlock } from '@/blocks/ButtonLink/config'
import { FileLink as FileLinkBlock } from '@/blocks/FileLink/config'
import { getRegisteredInlineBlocks } from '@/fields/inlineBlocksRegistry'

/* ── True inline blocks — rendered within text flow, not between paragraphs ── */
const EDITOR_INLINE_BLOCKS: Block[] = [InlineIcon, ButtonLinkBlock, FileLinkBlock]
const EDITOR_INLINE_BLOCK_SLUGS = new Set(EDITOR_INLINE_BLOCKS.map((b) => b.slug))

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
  'block-xs',
  'block-sm',
  'block-base',
  'block-md',
  'block-lg',
  'block-xl',
  'block-2xl',
  'block-3xl',
  'block-4xl',
  'block-5xl',
  'block-6xl',
  'block-7xl',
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

/* ── Blocks never available as inline (page-level layout only) ── */
const DEFAULT_INLINE_EXCLUDE_SLUGS = [
  'hero', // Page-level layout only
  'content', // Column layout wrapper
  'flexContent', // Percent-width column layout wrapper
  'section', // Layout wrapper with heading
  'gallery', // Complex layout block
  'container', // Layout wrapper
  'calendarView', // Complex interactive calendar
  'articleListing', // Full archive page component
  'contactListing', // Full archive page component
  'subjectListing', // Full archive page component
]

/**
 * Linear depth chain for blocks with rich text editors.
 * Each block at depth N includes all blocks at depth N+1..max + leaf blocks.
 *
 * Max 3 levels deep for admin performance:
 *   Content → Collapsible(0) → Table(1) → leaf blocks (text-only editors)
 *
 * Leaf blocks (depth 2+) have noInlineBlocks — their editors only have text formatting.
 */
const INLINE_EDITOR_DEPTH_CHAIN: string[][] = [
  /* depth 0 */ ['collapsible'],
  /* depth 1 */ ['table'],
  /* depth 2 */ ['noticeCard', 'featureCard', 'imageText', 'iconCard', 'banner', 'formBlock'],
]

function getSlugsAtOrAbove(depth: number): string[] {
  const slugs: string[] = []
  for (let i = 0; i <= depth && i < INLINE_EDITOR_DEPTH_CHAIN.length; i++) {
    slugs.push(...INLINE_EDITOR_DEPTH_CHAIN[i])
  }
  return slugs
}

interface BlockEditorOptions {
  /** Heading sizes to enable. Default: ['h2','h3','h4'] */
  headings?: ('h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')[]
  /** Block slugs to exclude from inline blocks (added to default exclusions) */
  excludeInlineBlocks?: string[]
  /**
   * Nesting depth — blocks at this depth and above are excluded.
   * See INLINE_EDITOR_DEPTH_CHAIN for the order.
   */
  depth?: number
  /** Disable all block-level blocks in the editor (inline blocks like InlineIcon/ButtonLink/FileLink are always available) */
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
 * layout wrappers and full-page components (see DEFAULT_INLINE_EXCLUDE_SLUGS).
 *
 * Each block with an editor should exclude ONLY ITSELF via excludeInlineBlocks
 * to allow ANY nesting combination. The editor user picks the order at runtime.
 *
 * Usage:
 *   editor: createBlockEditor()                                        // top-level, all blocks
 *   editor: createBlockEditor({ excludeInlineBlocks: ['collapsible'] }) // self-exclusion
 *   editor: createBlockEditor({ noInlineBlocks: true })                 // inline blocks only (InlineIcon, ButtonLink, FileLink)
 */
export function createBlockEditor(options?: BlockEditorOptions) {
  const {
    headings = ['h2', 'h3', 'h4', 'h5', 'h6'],
    excludeInlineBlocks = [],
    depth,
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
          'brand-primary-light': {
            label: 'Primary Light',
            css: { 'background-color': tw.primaryLight },
          },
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
    LinkFeature({
      enabledCollections: linkableCollections,
      fields: ({ defaultFields }) => {
        // Override the built-in `url` field so its defaultValue is empty string
        // instead of the hardcoded "https://" baked into @payloadcms/richtext-lexical.
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'url') {
            return { ...field, defaultValue: '' } as Field
          }
          return field as Field
        })
      },
    }),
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
      let blocks: Block[] = []

      if (!noInlineBlocks) {
        const blockExcludeSet = new Set([
          ...DEFAULT_INLINE_EXCLUDE_SLUGS,
          ...excludeInlineBlocks,
          ...(depth !== undefined ? getSlugsAtOrAbove(depth) : []),
        ])
        blocks = getRegisteredInlineBlocks().filter(
          (b) => !blockExcludeSet.has(b.slug) && !EDITOR_INLINE_BLOCK_SLUGS.has(b.slug),
        )
      }

      return [
        ...filteredFeatures,
        BlocksFeature({ blocks, inlineBlocks: EDITOR_INLINE_BLOCKS }),
      ]
    },
  })
}

/** Default block editor — all inline blocks, standard headings (h2-h4) */
export const blockLexical = createBlockEditor()
