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
import { Image } from '@/blocks/Image/config'
import { ButtonLink } from '@/blocks/ButtonLink/config'
import { Banner } from '@/blocks/Banner/config'
import { PageLinks } from '@/blocks/PageLinks/config'
import { Map } from '@/blocks/Map/config'
import { DocumentPreview } from '@/blocks/DocumentPreview/config'
import { ArticleReference } from '@/blocks/ArticleReference/config'
import { FeatureCard } from '@/blocks/FeatureCard/config'
import { LogoGrid } from '@/blocks/LogoGrid/config'
import { BarList } from '@/blocks/BarList/config'
import { Testimonial } from '@/blocks/Testimonial/config'
import { Container } from '@/blocks/Container/config'
import { NoticeCard } from '@/blocks/NoticeCard/config'
import { LinkCard } from '@/blocks/LinkCard/config'
import { IconCard } from '@/blocks/IconCard/config'
import { EventList } from '@/blocks/EventList/config'
import { ImageLink } from '@/blocks/ImageLink/config'
import { ImageText } from '@/blocks/ImageText/config'
import { Timeline } from '@/blocks/Timeline/config'
import { CalendarView } from '@/blocks/CalendarView/config'

export const articleBlocks: Block[] = [
  Content,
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
