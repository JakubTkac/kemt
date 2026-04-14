import React, { Fragment } from 'react'
import dynamic from 'next/dynamic'

import type { Page, Article, Contact } from '@/payload-types'

// Async server components must be statically imported (React.lazy does not support async components)
import { LatestArticles } from '@/blocks/LatestArticles/Component'
import { ContactListingBlockComponent } from '@/blocks/ContactListing/Component'
import { ArticleListingBlockComponent } from '@/blocks/ArticleListing/Component'
import { SubjectReferenceBlockComponent } from '@/blocks/SubjectReference/Component'
import { CalendarViewBlockComponent } from '@/blocks/CalendarView/Component'

// All other blocks are dynamically imported for code splitting
// Each block loads its own JS chunk only when used on the page
const blockComponents = {
  content: dynamic(() => import('@/blocks/Content/Component').then((m) => m.ContentBlock)),
  image: dynamic(() => import('@/blocks/Image/Component').then((m) => m.ImageBlockComponent)),
  buttonLink: dynamic(() =>
    import('@/blocks/ButtonLink/Component').then((m) => m.ButtonLinkBlockComponent),
  ),
  banner: dynamic(() => import('@/blocks/Banner/Component').then((m) => m.BannerBlock)),
  cta: dynamic(() => import('@/blocks/CallToAction/Component').then((m) => m.CallToActionBlock)),
  formBlock: dynamic(() => import('@/blocks/Form/Component').then((m) => m.FormBlock)),
  hero: dynamic(() => import('@/blocks/Hero/Component').then((m) => m.Hero)),
  mediaBlock: dynamic(() => import('@/blocks/MediaBlock/Component').then((m) => m.MediaBlock)),
  heading: dynamic(() => import('@/blocks/Heading/Component').then((m) => m.HeadingBlockComponent)),
  latestArticles: LatestArticles,
  statsBlock: dynamic(() => import('@/blocks/StatsBlock/Component').then((m) => m.StatsBlock)),
  quickLinks: dynamic(() =>
    import('@/blocks/QuickLinksBlock/Component').then((m) => m.QuickLinksBlock),
  ),
  section: dynamic(() => import('@/blocks/Section/Component').then((m) => m.SectionBlockComponent)),
  gallery: dynamic(() => import('@/blocks/Gallery/Component').then((m) => m.GalleryBlockComponent)),
  collapsible: dynamic(() =>
    import('@/blocks/Collapsible/Component').then((m) => m.CollapsibleBlockComponent),
  ),
  fileLink: dynamic(() =>
    import('@/blocks/FileLink/Component').then((m) => m.FileLinkBlockComponent),
  ),
  contactListing: ContactListingBlockComponent,
  articleListing: ArticleListingBlockComponent,
  table: dynamic(() => import('@/blocks/Table/Component').then((m) => m.TableBlockComponent)),
  contactReference: dynamic(() =>
    import('@/blocks/ContactReference/Component').then((m) => m.ContactReferenceBlockComponent),
  ),
  subjectReference: SubjectReferenceBlockComponent,
  pageLinks: dynamic(() =>
    import('@/blocks/PageLinks/Component').then((m) => m.PageLinksBlockComponent),
  ),
  map: dynamic(() => import('@/blocks/Map/Component').then((m) => m.MapBlockComponent)),
  documentPreview: dynamic(() =>
    import('@/blocks/DocumentPreview/Component').then((m) => m.DocumentPreviewBlockComponent),
  ),
  articleReference: dynamic(() =>
    import('@/blocks/ArticleReference/Component').then((m) => m.ArticleReferenceBlockComponent),
  ),
  featureCard: dynamic(() =>
    import('@/blocks/FeatureCard/Component').then((m) => m.FeatureCardBlockComponent),
  ),
  logoGrid: dynamic(() =>
    import('@/blocks/LogoGrid/Component').then((m) => m.LogoGridBlockComponent),
  ),
  barList: dynamic(() => import('@/blocks/BarList/Component').then((m) => m.BarListBlockComponent)),
  testimonial: dynamic(() =>
    import('@/blocks/Testimonial/Component').then((m) => m.TestimonialBlockComponent),
  ),
  container: dynamic(() =>
    import('@/blocks/Container/Component').then((m) => m.ContainerBlockComponent),
  ),
  noticeCard: dynamic(() =>
    import('@/blocks/NoticeCard/Component').then((m) => m.NoticeCardBlockComponent),
  ),
  linkCard: dynamic(() =>
    import('@/blocks/LinkCard/Component').then((m) => m.LinkCardBlockComponent),
  ),
  iconCard: dynamic(() =>
    import('@/blocks/IconCard/Component').then((m) => m.IconCardBlockComponent),
  ),
  eventList: dynamic(() =>
    import('@/blocks/EventList/Component').then((m) => m.EventListBlockComponent),
  ),
  imageLink: dynamic(() =>
    import('@/blocks/ImageLink/Component').then((m) => m.ImageLinkBlockComponent),
  ),
  timeline: dynamic(() =>
    import('@/blocks/Timeline/Component').then((m) => m.TimelineBlockComponent),
  ),
  compactCard: dynamic(() =>
    import('@/blocks/CompactCard/Component').then((m) => m.CompactCardBlockComponent),
  ),
  imageText: dynamic(() =>
    import('@/blocks/ImageText/Component').then((m) => m.ImageTextBlockComponent),
  ),
  iconBlock: dynamic(() =>
    import('@/blocks/IconBlock/Component').then((m) => m.IconBlockComponent),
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
              const isContained = containedBlocks.has(blockType)

              return (
                <div className={isFullBleed ? '' : 'my-16'} key={index}>
                  {isContained ? (
                    <div className="container mx-auto px-px-sm">
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      <Block
                        {...(block as any)}
                        disableInnerContainer
                        article={article}
                        contact={contact}
                        locale={locale}
                        searchParams={searchParams}
                      />
                    </div>
                  ) : (
                    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
                    <Block
                      {...(block as any)}
                      disableInnerContainer
                      article={article}
                      contact={contact}
                      locale={locale}
                      searchParams={searchParams}
                    />
                  )}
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
