import type { Block } from 'payload'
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
        fontSize: {
          'size-xs':   { label: '12px · block-xs',   css: { 'font-size': 'var(--font-size-xs)' } },
          'size-sm':   { label: '14px · block-sm',   css: { 'font-size': 'var(--font-size-sm)' } },
          'size-base': { label: '16px · block-base', css: { 'font-size': 'var(--font-size-base)' } },
          'size-md':   { label: '18px · block-md',   css: { 'font-size': 'var(--font-size-md)' } },
          'size-lg':   { label: '20px · block-lg',   css: { 'font-size': 'var(--font-size-lg)' } },
          'size-24':   { label: '24px · block-24',   css: { 'font-size': 'var(--font-size-24)' } },
          'size-28':   { label: '28px · block-28',   css: { 'font-size': 'var(--font-size-28)' } },
          'size-xl':   { label: '30px · block-xl',   css: { 'font-size': 'var(--font-size-xl)' } },
        },
        color: {
          ...defaultColors.text,
          'brand-primary':       { label: 'Primary',       css: { color: 'var(--brand-primary)' } },
          'brand-primary-light': { label: 'Primary Light', css: { color: 'var(--brand-primary-light)' } },
          'brand-secondary':     { label: 'Secondary',     css: { color: 'var(--brand-secondary)' } },
          'brand-dark':          { label: 'Dark',          css: { color: 'var(--brand-dark)' } },
        },
        background: {
          ...defaultColors.background,
          'brand-primary':       { label: 'Primary',       css: { 'background-color': 'var(--brand-primary)' } },
          'brand-primary-light': { label: 'Primary Light', css: { 'background-color': 'var(--brand-primary-light)' } },
          'brand-secondary':     { label: 'Secondary',     css: { 'background-color': 'var(--brand-secondary)' } },
          'brand-dark':          { label: 'Dark',          css: { 'background-color': 'var(--brand-dark)' } },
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
