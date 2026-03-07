import type { Block } from 'payload'

import { Content } from '@/blocks/Content/config'
import { Heading } from '@/blocks/Heading/config'
import { MediaBlock } from '@/blocks/MediaBlock/config'
import { Gallery } from '@/blocks/Gallery/config'
import { Table } from '@/blocks/Table/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { FileLink } from '@/blocks/FileLink/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { CallToAction } from '@/blocks/CallToAction/config'

export const articleBlocks: Block[] = [
  Content,
  Heading,
  MediaBlock,
  Gallery,
  Table,
  Collapsible,
  FileLink,
  ContactReference,
  SubjectReference,
  CallToAction,
]

export const contactBlocks: Block[] = [
  Content,
  Heading,
  MediaBlock,
  Table,
  Collapsible,
  FileLink,
  SubjectReference,
]

export const subjectBlocks: Block[] = [
  Content,
  Heading,
  MediaBlock,
  Table,
  Collapsible,
  FileLink,
  Gallery,
  ContactReference,
]
