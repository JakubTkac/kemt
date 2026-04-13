import React, { Fragment } from 'react'

import type { Page, Article, Contact } from '@/payload-types'

import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { Hero } from '@/blocks/Hero/Component'
import { HeadingBlockComponent } from '@/blocks/Heading/Component'
import { LatestArticles } from '@/blocks/LatestArticles/Component'
import { StatsBlock } from '@/blocks/StatsBlock/Component'
import { QuickLinksBlock } from '@/blocks/QuickLinksBlock/Component'
import { SectionBlockComponent } from '@/blocks/Section/Component'
import { GalleryBlockComponent } from '@/blocks/Gallery/Component'
import { CollapsibleBlockComponent } from '@/blocks/Collapsible/Component'
import { FileLinkBlockComponent } from '@/blocks/FileLink/Component'
import { ContactListingBlockComponent } from '@/blocks/ContactListing/Component'
import { ArticleListingBlockComponent } from '@/blocks/ArticleListing/Component'
import { TableBlockComponent } from '@/blocks/Table/Component'
import { ContactReferenceBlockComponent } from '@/blocks/ContactReference/Component'
import { SubjectReferenceBlockComponent } from '@/blocks/SubjectReference/Component'
import { ImageBlockComponent } from '@/blocks/Image/Component'
import { ButtonLinkBlockComponent } from '@/blocks/ButtonLink/Component'
import { BannerBlock } from '@/blocks/Banner/Component'
import { PageLinksBlockComponent } from '@/blocks/PageLinks/Component'
import { MapBlockComponent } from '@/blocks/Map/Component'
import { DocumentPreviewBlockComponent } from '@/blocks/DocumentPreview/Component'
import { ArticleReferenceBlockComponent } from '@/blocks/ArticleReference/Component'
import { FeatureCardBlockComponent } from '@/blocks/FeatureCard/Component'
import { LogoGridBlockComponent } from '@/blocks/LogoGrid/Component'
import { BarListBlockComponent } from '@/blocks/BarList/Component'
import { TestimonialBlockComponent } from '@/blocks/Testimonial/Component'
import { ContainerBlockComponent } from '@/blocks/Container/Component'
import { NoticeCardBlockComponent } from '@/blocks/NoticeCard/Component'
import { LinkCardBlockComponent } from '@/blocks/LinkCard/Component'
import { IconCardBlockComponent } from '@/blocks/IconCard/Component'
import { EventListBlockComponent } from '@/blocks/EventList/Component'
import { ImageLinkBlockComponent } from '@/blocks/ImageLink/Component'
import { CompactCardBlockComponent } from '@/blocks/CompactCard/Component'

const blockComponents = {
  content: ContentBlock,
  image: ImageBlockComponent,
  buttonLink: ButtonLinkBlockComponent,
  banner: BannerBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  hero: Hero,
  mediaBlock: MediaBlock,
  heading: HeadingBlockComponent,
  latestArticles: LatestArticles,
  statsBlock: StatsBlock,
  quickLinks: QuickLinksBlock,
  section: SectionBlockComponent,
  gallery: GalleryBlockComponent,
  collapsible: CollapsibleBlockComponent,
  fileLink: FileLinkBlockComponent,
  contactListing: ContactListingBlockComponent,
  articleListing: ArticleListingBlockComponent,
  table: TableBlockComponent,
  contactReference: ContactReferenceBlockComponent,
  subjectReference: SubjectReferenceBlockComponent,
  pageLinks: PageLinksBlockComponent,
  map: MapBlockComponent,
  documentPreview: DocumentPreviewBlockComponent,
  articleReference: ArticleReferenceBlockComponent,
  featureCard: FeatureCardBlockComponent,
  logoGrid: LogoGridBlockComponent,
  barList: BarListBlockComponent,
  testimonial: TestimonialBlockComponent,
  container: ContainerBlockComponent,
  noticeCard: NoticeCardBlockComponent,
  linkCard: LinkCardBlockComponent,
  iconCard: IconCardBlockComponent,
  eventList: EventListBlockComponent,
  imageLink: ImageLinkBlockComponent,
  compactCard: CompactCardBlockComponent,
}

// Blocks that should render full-bleed without vertical margin
const fullBleedBlocks: string[] = ['hero']

export const RenderBlocks: React.FC<{
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blocks: Page['layout'][0][] | { blockType: string; [key: string]: any }[]
  article?: Article | null
  contact?: Contact | null
  locale?: string
  searchParams?: Record<string, string | undefined>
}> = (props) => {
  const { blocks, article, contact, locale, searchParams } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType as keyof typeof blockComponents]

            if (Block) {
              const isFullBleed = fullBleedBlocks.includes(blockType)

              return (
                <div className={isFullBleed ? '' : 'my-16'} key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer article={article} contact={contact} locale={locale} searchParams={searchParams} />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
