import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnderlineFeature,
  UnorderedListFeature,
  TextStateFeature,
  defaultColors,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { linkableCollections } from '@/fields/linkCollections'

/**
 * Shared lightweight Lexical editor for block richText fields.
 * Includes: paragraph, headings (h2-h4), bold, italic, underline,
 * text/bg colors, ordered/unordered lists, links.
 *
 * Use this instead of defining a custom editor per block.
 */
export const blockLexical = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    TextStateFeature({
      state: {
        color: defaultColors.text,
        background: defaultColors.background,
      },
    }),
    UnorderedListFeature(),
    OrderedListFeature(),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
    LinkFeature({
      enabledCollections: linkableCollections,
    }),
  ],
})
