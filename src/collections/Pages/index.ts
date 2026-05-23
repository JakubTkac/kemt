import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FlexContent } from '../../blocks/FlexContent/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { Hero } from '../../blocks/Hero/config'
import { Heading } from '../../blocks/Heading/config'
import { LatestArticles } from '../../blocks/LatestArticles/config'
import { StatsBlock } from '../../blocks/StatsBlock/config'
import { QuickLinksBlock } from '../../blocks/QuickLinksBlock/config'
import { Section } from '../../blocks/Section/config'
import { Gallery } from '../../blocks/Gallery/config'
import { Collapsible } from '../../blocks/Collapsible/config'
import { FileLink } from '../../blocks/FileLink/config'
import { ContactListing } from '../../blocks/ContactListing/config'
import { ArticleListing } from '../../blocks/ArticleListing/config'
import { SubjectListing } from '../../blocks/SubjectListing/config'
import { Table } from '../../blocks/Table/config'
import { ContactReference } from '../../blocks/ContactReference/config'
import { SubjectReference } from '../../blocks/SubjectReference/config'
import { Image } from '../../blocks/Image/config'
import { ButtonLink } from '../../blocks/ButtonLink/config'
import { Banner } from '../../blocks/Banner/config'
import { PageLinks } from '../../blocks/PageLinks/config'
import { Map } from '../../blocks/Map/config'
import { DocumentPreview } from '../../blocks/DocumentPreview/config'
import { ArticleReference } from '../../blocks/ArticleReference/config'
import { FeatureCard } from '../../blocks/FeatureCard/config'
import { LogoGrid } from '../../blocks/LogoGrid/config'
import { BarList } from '../../blocks/BarList/config'
import { Testimonial } from '../../blocks/Testimonial/config'
import { Container } from '../../blocks/Container/config'
import { NoticeCard } from '../../blocks/NoticeCard/config'
import { LinkCard } from '../../blocks/LinkCard/config'
import { IconCard } from '../../blocks/IconCard/config'
import { EventList } from '../../blocks/EventList/config'
import { ImageLink } from '../../blocks/ImageLink/config'
import { CompactCard } from '../../blocks/CompactCard/config'
import { ImageText } from '../../blocks/ImageText/config'
import { Timeline } from '../../blocks/Timeline/config'
import { CalendarView } from '../../blocks/CalendarView/config'
import { IconBlock } from '../../blocks/IconBlock/config'
import { NewsletterBlock } from '../../blocks/NewsletterBlock/config'
import { slugField, type TextField } from 'payload'
import { ensureUniqueSlug } from '../../hooks/ensureUniqueSlug'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { populateMeta } from '../../hooks/populateMeta'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { payloadSlugify } from '../../utilities/toSlug'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: {
    singular: { en: 'Page', sk: 'Stránka' },
    plural: { en: 'Pages', sk: 'Stránky' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  forceSelect: {
    title: true,
    slug: true,
    pageType: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'pageType', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    pagination: { defaultLimit: 25 },
    enableListViewSelectAPI: true,
    components: {
      beforeListTable: ['@/collections/Pages/ScrapeButtons'],
    },
    livePreview: {
      url: ({ data, req, locale }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
          locale: locale?.code,
        }),
    },
    preview: (data, { req, locale }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
        locale,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                Hero,
                Heading,
                CallToAction,
                Content,
                FlexContent,
                Image,
                MediaBlock,
                FormBlock,
                LatestArticles,
                StatsBlock,
                QuickLinksBlock,
                Section,
                Gallery,
                Collapsible,
                FileLink,
                ContactListing,
                ArticleListing,
                SubjectListing,
                Table,
                ContactReference,
                SubjectReference,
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
                CompactCard,
                ImageText,
                Timeline,
                CalendarView,
                IconBlock,
                NewsletterBlock,
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: { en: 'Content', sk: 'Obsah' },
        },
        {
          name: 'meta',
          label: { en: 'SEO', sk: 'SEO' },
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'pageType',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: { en: 'Default Page', sk: 'Štandardná stránka' }, value: 'default' },
        { label: { en: 'Home Page', sk: 'Domovská stránka' }, value: 'home' },
        {
          label: { en: 'Article Index Page', sk: 'Stránka zoznamu článkov' },
          value: 'articleIndex',
        },
        {
          label: { en: 'Article Detail Page', sk: 'Stránka detailu článku' },
          value: 'articleDetail',
        },
        {
          label: { en: 'Contact Index Page', sk: 'Stránka zoznamu kontaktov' },
          value: 'contactIndex',
        },
        {
          label: { en: 'Contact Detail Page', sk: 'Stránka detailu kontaktu' },
          value: 'contactDetail',
        },
        {
          label: { en: 'Subject Index Page', sk: 'Stránka zoznamu predmetov' },
          value: 'subjectIndex',
        },
        {
          label: { en: 'Subject Detail Page', sk: 'Stránka detailu predmetu' },
          value: 'subjectDetail',
        },
        { label: { en: 'Event Index Page', sk: 'Stránka zoznamu udalostí' }, value: 'eventIndex' },
        {
          label: { en: 'Event Detail Page', sk: 'Stránka detailu udalosti' },
          value: 'eventDetail',
        },
      ],
      admin: {
        position: 'sidebar',
        description: {
          en: 'Article Index/Detail: layout for article pages. Contact Index/Detail: layout for contact pages (use {{contact.fullName}}, {{contact.content}}, etc.).',
          sk: 'Článok Index/Detail: rozloženie pre stránky článkov. Kontakt Index/Detail: rozloženie pre stránky kontaktov (použite {{contact.fullName}}, {{contact.content}}, atď.).',
        },
      },
    },
    {
      name: 'showBreadcrumbs',
      type: 'checkbox',
      defaultValue: false,
      label: { en: 'Show Breadcrumbs', sk: 'Zobraziť drobečkovú navigáciu' },
      admin: {
        position: 'sidebar',
        description: {
          en: "Display breadcrumb navigation above content based on this page's position in the navigation tree.",
          sk: 'Zobrazuje drobečkovú navigáciu nad obsahom na základe pozície stránky v navigačnom strome.',
        },
      },
    },
    {
      name: 'showSideNav',
      type: 'checkbox',
      defaultValue: false,
      label: { en: 'Show Side Navigation', sk: 'Zobraziť bočnú navigáciu' },
      admin: {
        position: 'sidebar',
        description: {
          en: 'Display sidebar navigation showing sibling pages at the same level.',
          sk: 'Zobrazuje bočnú navigáciu so susednými stránkami na rovnakej úrovni.',
        },
      },
    },
    {
      name: 'showTableOfContents',
      type: 'checkbox',
      defaultValue: false,
      label: { en: 'Show Table of Contents', sk: 'Zobraziť obsah stránky' },
      admin: {
        position: 'sidebar',
        description: {
          en: 'Display a numbered sidebar with links to all Section headings on this page.',
          sk: 'Zobrazuje číslovaný bočný panel s odkazmi na všetky sekcie na tejto stránke.',
        },
      },
    },
    {
      name: 'showChildPages',
      type: 'checkbox',
      defaultValue: false,
      label: { en: 'Show Child Pages', sk: 'Zobraziť podstránky' },
      admin: {
        position: 'sidebar',
        description: {
          en: 'Display a list of child pages from the navigation tree below the content.',
          sk: 'Zobrazuje zoznam podstránok z navigačného stromu pod obsahom.',
        },
      },
    },
    {
      name: 'showFindMore',
      type: 'checkbox',
      defaultValue: false,
      label: { en: 'Show Find More', sk: 'Zobraziť Zistiť viac' },
      admin: {
        position: 'sidebar',
        description: {
          en: 'Display the "Find More" link section at the bottom of the page.',
          sk: 'Zobrazuje sekciu „Zistiť viac" s odkazmi v spodnej časti stránky.',
        },
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField({
      localized: true,
      slugify: payloadSlugify,
      overrides: (field) => {
        const slugTextField = field.fields[1] as TextField
        slugTextField.unique = false
        const existing = slugTextField.hooks?.beforeChange || []
        slugTextField.hooks = {
          ...slugTextField.hooks,
          beforeChange: [...existing, ensureUniqueSlug('pages')],
        }
        return field
      },
    }),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt, populateMeta],
    afterDelete: [revalidateDelete],
  },

  versions: {
    drafts: {
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
