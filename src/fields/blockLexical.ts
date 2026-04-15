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
        color: defaultColors.text,
        background: defaultColors.background,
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
