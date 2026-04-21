import type { TextFieldSingleValidation } from 'payload'
import {
  AlignFeature,
  BlockquoteFeature,
  BlocksFeature,
  BoldFeature,
  ChecklistFeature,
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
  lexicalEditor,
  UnderlineFeature,
  UnorderedListFeature,
  TextStateFeature,
  defaultColors,
  type LinkFields,
} from '@payloadcms/richtext-lexical'
import { linkableCollections } from '@/fields/linkCollections'
import { FileLink } from '@/blocks/FileLink/config'
import { ButtonLink } from '@/blocks/ButtonLink/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { Image } from '@/blocks/Image/config'
import { InlineIcon } from '@/blocks/InlineIcon/config'

// Rich Text Editor
export const defaultLexical = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
    UnderlineFeature(),
    BoldFeature(),
    ItalicFeature(),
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
    HorizontalRuleFeature(),
    BlockquoteFeature(),
    InlineCodeFeature(),
    StrikethroughFeature(),
    SuperscriptFeature(),
    SubscriptFeature(),
    RelationshipFeature(),
    // EXPERIMENTAL_TableFeature(), // disabled — breaks other features silently
    FixedToolbarFeature(),
    InlineToolbarFeature(),
    BlocksFeature({
      blocks: [Image, Collapsible, ContactReference, SubjectReference],
      inlineBlocks: [InlineIcon, ButtonLink, FileLink],
    }),
    LinkFeature({
      enabledCollections: linkableCollections,
      fields: ({ defaultFields }) => {
        const defaultFieldsWithoutUrl = defaultFields.filter((field) => {
          if ('name' in field && field.name === 'url') return false
          return true
        })

        return [
          ...defaultFieldsWithoutUrl,
          {
            name: 'url',
            type: 'text',
            defaultValue: '',
            admin: {
              condition: (_data, siblingData) => siblingData?.linkType !== 'internal',
            },
            label: ({ t }) => t('fields:enterURL'),
            required: true,
            validate: ((value, options) => {
              if ((options?.siblingData as LinkFields)?.linkType === 'internal') {
                return true // no validation needed, as no url should exist for internal links
              }
              return value ? true : 'URL is required'
            }) as TextFieldSingleValidation,
          },
        ]
      },
    }),
  ],
})
