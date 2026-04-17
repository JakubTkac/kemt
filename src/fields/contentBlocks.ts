import type { Block } from 'payload'
import { registerInlineBlocks } from '@/fields/inlineBlocksRegistry'

/* ── All block imports (alphabetical) ── */
import { ArticleListing } from '@/blocks/ArticleListing/config'
import { ArticleReference } from '@/blocks/ArticleReference/config'
import { Banner } from '@/blocks/Banner/config'
import { BarList } from '@/blocks/BarList/config'
import { ButtonLink } from '@/blocks/ButtonLink/config'
import { CalendarView } from '@/blocks/CalendarView/config'
import { CallToAction } from '@/blocks/CallToAction/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { CompactCard } from '@/blocks/CompactCard/config'
import { ContactListing } from '@/blocks/ContactListing/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { Container } from '@/blocks/Container/config'
import { Content } from '@/blocks/Content/config'
import { DocumentPreview } from '@/blocks/DocumentPreview/config'
import { EventList } from '@/blocks/EventList/config'
import { FeatureCard } from '@/blocks/FeatureCard/config'
import { FileLink } from '@/blocks/FileLink/config'
import { FlexContent } from '@/blocks/FlexContent/config'
import { FormBlock } from '@/blocks/Form/config'
import { Gallery } from '@/blocks/Gallery/config'
import { Heading } from '@/blocks/Heading/config'
import { Hero } from '@/blocks/Hero/config'
import { IconBlock } from '@/blocks/IconBlock/config'
import { IconCard } from '@/blocks/IconCard/config'
import { Image } from '@/blocks/Image/config'
import { ImageLink } from '@/blocks/ImageLink/config'
import { ImageText } from '@/blocks/ImageText/config'
import { LatestArticles } from '@/blocks/LatestArticles/config'
import { LinkCard } from '@/blocks/LinkCard/config'
import { LogoGrid } from '@/blocks/LogoGrid/config'
import { Map } from '@/blocks/Map/config'
import { MediaBlock } from '@/blocks/MediaBlock/config'
import { NewsletterBlock } from '@/blocks/NewsletterBlock/config'
import { NoticeCard } from '@/blocks/NoticeCard/config'
import { PageLinks } from '@/blocks/PageLinks/config'
import { QuickLinksBlock } from '@/blocks/QuickLinksBlock/config'
import { Section } from '@/blocks/Section/config'
import { StatsBlock } from '@/blocks/StatsBlock/config'
import { SubjectListing } from '@/blocks/SubjectListing/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { Table } from '@/blocks/Table/config'
import { Testimonial } from '@/blocks/Testimonial/config'
import { Timeline } from '@/blocks/Timeline/config'

/* ── Register ALL blocks for inline use in rich text editors ── */
/* The default exclude list in blockLexical.ts filters out layout wrappers */
/* and full-page components. Everything else is available as inline blocks. */
registerInlineBlocks([
  ArticleListing,
  ArticleReference,
  Banner,
  BarList,
  ButtonLink,
  CalendarView,
  CallToAction,
  Collapsible,
  CompactCard,
  ContactListing,
  ContactReference,
  Container,
  Content,
  DocumentPreview,
  EventList,
  FeatureCard,
  FileLink,
  FlexContent,
  FormBlock,
  Gallery,
  Heading,
  Hero,
  IconBlock,
  IconCard,
  Image,
  ImageLink,
  ImageText,
  LatestArticles,
  LinkCard,
  LogoGrid,
  Map,
  MediaBlock,
  NewsletterBlock,
  NoticeCard,
  PageLinks,
  QuickLinksBlock,
  Section,
  StatsBlock,
  SubjectListing,
  SubjectReference,
  Table,
  Testimonial,
  Timeline,
])

/* ── Block sets per collection ── */

export const articleBlocks: Block[] = [
  Content,
  FlexContent,
  Heading,
  Image,
  MediaBlock,
  Gallery,
  Table,
  Collapsible,
  FileLink,
  ContactReference,
  SubjectReference,
  CallToAction,
  ButtonLink,
  Banner,
  PageLinks,
  Map,
  DocumentPreview,
  ArticleReference,
  FeatureCard,
  LogoGrid,
  BarList,
  Testimonial,
  Container,
  NoticeCard,
  LinkCard,
  IconCard,
  EventList,
  ImageLink,
  ImageText,
  Timeline,
  CalendarView,
  NewsletterBlock,
]

export const contactBlocks: Block[] = [
  Content,
  Heading,
  Image,
  MediaBlock,
  Table,
  Collapsible,
  FileLink,
  SubjectReference,
  ButtonLink,
  Banner,
  PageLinks,
  Map,
  DocumentPreview,
  ArticleReference,
]

export const subjectBlocks: Block[] = [
  Content,
  Heading,
  Image,
  MediaBlock,
  Table,
  Collapsible,
  FileLink,
  Gallery,
  ContactReference,
  ButtonLink,
  Banner,
  PageLinks,
  Map,
  DocumentPreview,
  ArticleReference,
]
