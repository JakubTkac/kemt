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

const EDITOR_INLINE_BLOCKS: Block[] = [InlineIcon, ButtonLinkBlock, FileLinkBlock]
const EDITOR_INLINE_BLOCK_SLUGS = new Set(EDITOR_INLINE_BLOCKS.map((b) => b.slug))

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
  'latestArticles', // Page-level feed block
  'newsletter', // Page-level signup block
]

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
  headings?: ('h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')[]
  excludeInlineBlocks?: string[]
  depth?: number
  noInlineBlocks?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extraFeatures?: FeatureProviderServer<any, any, any>[]
  exclude?: string[]
}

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
    // EXPERIMENTAL_TableFeature(),
    LinkFeature({
      enabledCollections: linkableCollections,
      fields: ({ defaultFields }) => {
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

      return [...filteredFeatures, BlocksFeature({ blocks, inlineBlocks: EDITOR_INLINE_BLOCKS })]
    },
  })
}

export const blockLexical = createBlockEditor()
