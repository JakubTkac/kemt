import React, { Fragment, Suspense } from 'react'
import dynamic from 'next/dynamic'
import { BlockLoading } from '@/components/loading'

import type { Page, Article, Contact } from '@/payload-types'

// Async server components must be statically imported (React.lazy does not support async components)
import { LatestArticles } from '@/blocks/LatestArticles/Component'
import { ContactListingBlockComponent } from '@/blocks/ContactListing/Component'
import { ArticleListingBlockComponent } from '@/blocks/ArticleListing/Component'
import { SubjectReferenceBlockComponent } from '@/blocks/SubjectReference/Component'
import { SubjectListingBlockComponent } from '@/blocks/SubjectListing/Component'
import { CalendarViewBlockComponent } from '@/blocks/CalendarView/Component'
import { PageLinksBlockComponent } from '@/blocks/PageLinks/Component'

// All other blocks are dynamically imported for code splitting
// Each block loads its own JS chunk only when used on the page
const blockComponents = {
  content: dynamic(() => import('@/blocks/Content/Component').then((m) => m.ContentBlock), {
    loading: () => <BlockLoading blockType="content" />,
  }),
  flexContent: dynamic(() =>
    import('@/blocks/FlexContent/Component').then((m) => m.FlexContentBlockComponent),
    { loading: () => <BlockLoading blockType="flexContent" /> },
  ),
  image: dynamic(() => import('@/blocks/Image/Component').then((m) => m.ImageBlockComponent), {
    loading: () => <BlockLoading blockType="image" />,
  }),
  buttonLink: dynamic(() =>
    import('@/blocks/ButtonLink/Component').then((m) => m.ButtonLinkBlockComponent),
    { loading: () => <BlockLoading blockType="buttonLink" /> },
  ),
  banner: dynamic(() => import('@/blocks/Banner/Component').then((m) => m.BannerBlock), {
    loading: () => <BlockLoading blockType="banner" />,
  }),
  cta: dynamic(() => import('@/blocks/CallToAction/Component').then((m) => m.CallToActionBlock), {
    loading: () => <BlockLoading blockType="cta" />,
  }),
  formBlock: dynamic(() => import('@/blocks/Form/Component').then((m) => m.FormBlock), {
    loading: () => <BlockLoading blockType="formBlock" />,
  }),
  hero: dynamic(() => import('@/blocks/Hero/Component').then((m) => m.Hero), {
    loading: () => <BlockLoading blockType="hero" />,
  }),
  mediaBlock: dynamic(() => import('@/blocks/MediaBlock/Component').then((m) => m.MediaBlock), {
    loading: () => <BlockLoading blockType="mediaBlock" />,
  }),
  heading: dynamic(() => import('@/blocks/Heading/Component').then((m) => m.HeadingBlockComponent), {
    loading: () => <BlockLoading blockType="heading" />,
  }),
  latestArticles: LatestArticles,
  statsBlock: dynamic(() => import('@/blocks/StatsBlock/Component').then((m) => m.StatsBlock), {
    loading: () => <BlockLoading blockType="statsBlock" />,
  }),
  quickLinks: dynamic(() =>
    import('@/blocks/QuickLinksBlock/Component').then((m) => m.QuickLinksBlock),
    { loading: () => <BlockLoading blockType="quickLinks" /> },
  ),
  section: dynamic(() => import('@/blocks/Section/Component').then((m) => m.SectionBlockComponent), {
    loading: () => <BlockLoading blockType="section" />,
  }),
  gallery: dynamic(() => import('@/blocks/Gallery/Component').then((m) => m.GalleryBlockComponent), {
    loading: () => <BlockLoading blockType="gallery" />,
  }),
  collapsible: dynamic(() =>
    import('@/blocks/Collapsible/Component').then((m) => m.CollapsibleBlockComponent),
    { loading: () => <BlockLoading blockType="collapsible" /> },
  ),
  fileLink: dynamic(() =>
    import('@/blocks/FileLink/Component').then((m) => m.FileLinkBlockComponent),
    { loading: () => <BlockLoading blockType="fileLink" /> },
  ),
  contactListing: ContactListingBlockComponent,
  articleListing: ArticleListingBlockComponent,
  subjectListing: SubjectListingBlockComponent,
  table: dynamic(() => import('@/blocks/Table/Component').then((m) => m.TableBlockComponent), {
    loading: () => <BlockLoading blockType="table" />,
  }),
  contactReference: dynamic(() =>
    import('@/blocks/ContactReference/Component').then((m) => m.ContactReferenceBlockComponent),
    { loading: () => <BlockLoading blockType="contactReference" /> },
  ),
  subjectReference: SubjectReferenceBlockComponent,
  pageLinks: PageLinksBlockComponent,
  map: dynamic(() => import('@/blocks/Map/Component').then((m) => m.MapBlockComponent), {
    loading: () => <BlockLoading blockType="map" />,
  }),
  documentPreview: dynamic(() =>
    import('@/blocks/DocumentPreview/Component').then((m) => m.DocumentPreviewBlockComponent),
    { loading: () => <BlockLoading blockType="documentPreview" /> },
  ),
  articleReference: dynamic(() =>
    import('@/blocks/ArticleReference/Component').then((m) => m.ArticleReferenceBlockComponent),
    { loading: () => <BlockLoading blockType="articleReference" /> },
  ),
  featureCard: dynamic(() =>
    import('@/blocks/FeatureCard/Component').then((m) => m.FeatureCardBlockComponent),
    { loading: () => <BlockLoading blockType="featureCard" /> },
  ),
  logoGrid: dynamic(() =>
    import('@/blocks/LogoGrid/Component').then((m) => m.LogoGridBlockComponent),
    { loading: () => <BlockLoading blockType="logoGrid" /> },
  ),
  barList: dynamic(() => import('@/blocks/BarList/Component').then((m) => m.BarListBlockComponent), {
    loading: () => <BlockLoading blockType="barList" />,
  }),
  testimonial: dynamic(() =>
    import('@/blocks/Testimonial/Component').then((m) => m.TestimonialBlockComponent),
    { loading: () => <BlockLoading blockType="testimonial" /> },
  ),
  container: dynamic(() =>
    import('@/blocks/Container/Component').then((m) => m.ContainerBlockComponent),
    { loading: () => <BlockLoading blockType="container" /> },
  ),
  noticeCard: dynamic(() =>
    import('@/blocks/NoticeCard/Component').then((m) => m.NoticeCardBlockComponent),
    { loading: () => <BlockLoading blockType="noticeCard" /> },
  ),
  linkCard: dynamic(() =>
    import('@/blocks/LinkCard/Component').then((m) => m.LinkCardBlockComponent),
    { loading: () => <BlockLoading blockType="linkCard" /> },
  ),
  iconCard: dynamic(() =>
    import('@/blocks/IconCard/Component').then((m) => m.IconCardBlockComponent),
    { loading: () => <BlockLoading blockType="iconCard" /> },
  ),
  eventList: dynamic(() =>
    import('@/blocks/EventList/Component').then((m) => m.EventListBlockComponent),
    { loading: () => <BlockLoading blockType="eventList" /> },
  ),
  imageLink: dynamic(() =>
    import('@/blocks/ImageLink/Component').then((m) => m.ImageLinkBlockComponent),
    { loading: () => <BlockLoading blockType="imageLink" /> },
  ),
  timeline: dynamic(() =>
    import('@/blocks/Timeline/Component').then((m) => m.TimelineBlockComponent),
    { loading: () => <BlockLoading blockType="timeline" /> },
  ),
  compactCard: dynamic(() =>
    import('@/blocks/CompactCard/Component').then((m) => m.CompactCardBlockComponent),
    { loading: () => <BlockLoading blockType="compactCard" /> },
  ),
  imageText: dynamic(() =>
    import('@/blocks/ImageText/Component').then((m) => m.ImageTextBlockComponent),
    { loading: () => <BlockLoading blockType="imageText" /> },
  ),
  iconBlock: dynamic(() =>
    import('@/blocks/IconBlock/Component').then((m) => m.IconBlockComponent),
    { loading: () => <BlockLoading blockType="iconBlock" /> },
  ),
  newsletter: dynamic(() =>
    import('@/blocks/NewsletterBlock/Component').then((m) => m.NewsletterBlockComponent),
    { loading: () => <BlockLoading blockType="newsletter" /> },
  ),
  calendarView: CalendarViewBlockComponent,
}

// Blocks that should render full-bleed without vertical margin
const fullBleedBlocks: string[] = ['hero']

// Blocks that should always be wrapped in a container (contained width)
const containedBlocks = new Set([
  'collapsible',
  'banner',
  'image',
  'mediaBlock',
  'fileLink',
  'quickLinks',
  'iconCard',
  'linkCard',
  'compactCard',
  'imageText',
  'calendarView',
  'imageLink',
])

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][] | { blockType: string; [key: string]: unknown }[]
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
              const isContained = containedBlocks.has(blockType)
              const BlockComponent = Block as React.ComponentType<typeof block & Record<string, unknown>>
              const blockProps = {
                ...block,
                disableInnerContainer: true,
                article,
                contact,
                locale,
                searchParams,
              }

              return (
                <div className={isFullBleed ? '' : 'my-16'} key={index}>
                  <Suspense fallback={<BlockLoading blockType={blockType} />}>
                    {isContained ? (
                      <div className="container mx-auto px-px-sm">
                        <BlockComponent {...blockProps} />
                      </div>
                    ) : (
                      <BlockComponent {...blockProps} />
                    )}
                  </Suspense>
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
