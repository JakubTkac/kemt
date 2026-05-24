import React from 'react'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
  type DefaultTypedEditorState,
} from '@payloadcms/richtext-lexical'
import {
  JSXConvertersFunction,
  LinkJSXConverter,
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'

import { CodeBlock, CodeBlockProps } from '@/blocks/Code/Component'

import type {
  CallToActionBlock as CTABlockProps,
  MediaBlock as MediaBlockProps,
  FileLinkBlock as FileLinkBlockProps,
  CollapsibleBlock as CollapsibleBlockProps,
  ImageBlock as ImageBlockProps,
  ButtonLinkBlock as ButtonLinkBlockProps,
  InlineIconBlock as InlineIconBlockProps,
  QuickLinksBlock as QuickLinksBlockProps,
} from '@/payload-types'

type BannerBlockProps = {
  blockType: 'banner'
  style?: 'info' | 'warning' | 'error' | 'success'
  content?: DefaultTypedEditorState
}
import { BannerBlock } from '@/blocks/Banner/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { FileLinkBlockComponent } from '@/blocks/FileLink/Component'
import { CollapsibleBlockComponent } from '@/blocks/Collapsible/Component'
import { ImageBlockComponent } from '@/blocks/Image/Component'
import { ButtonLinkBlockComponent } from '@/blocks/ButtonLink/Component'
import { InlineIconComponent } from '@/blocks/InlineIcon/Component'
import { ContactReferenceCard } from '@/blocks/ContactReference/Component'
import { SubjectReferenceCard } from '@/blocks/SubjectReference/Card'
import { NoticeCardBlockComponent } from '@/blocks/NoticeCard/Component'
import { IconBlockComponent } from '@/blocks/IconBlock/Component'
import { FeatureCardBlockComponent } from '@/blocks/FeatureCard/Component'
import { TestimonialBlockComponent } from '@/blocks/Testimonial/Component'
import { HeadingBlockComponent } from '@/blocks/Heading/Component'
import { TableBlockComponent } from '@/blocks/Table/Component'
import { BarListBlockComponent } from '@/blocks/BarList/Component'
import { PageLinksInner } from '@/blocks/PageLinks/Inner'
import { LogoGridBlockComponent } from '@/blocks/LogoGrid/Component'
import { EventListBlockComponent } from '@/blocks/EventList/Component'
import { TimelineBlockComponent } from '@/blocks/Timeline/Component'
import { LinkCardBlockComponent } from '@/blocks/LinkCard/Component'
import { IconCardBlockComponent } from '@/blocks/IconCard/Component'
import { ImageLinkBlockComponent } from '@/blocks/ImageLink/Component'
import { CompactCardBlockComponent } from '@/blocks/CompactCard/Component'
import { MapBlockComponent } from '@/blocks/Map/Component'
import { DocumentPreviewBlockComponent } from '@/blocks/DocumentPreview/Component'
import { ArticleReferenceBlockInner } from '@/blocks/ArticleReference/Inner'
import { ImageTextBlockComponent } from '@/blocks/ImageText/Component'
import { StatsBlock } from '@/blocks/StatsBlock/Component'
import { QuickLinksBlock } from '@/blocks/QuickLinksBlock/Component'
import type { Contact, Subject } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { getCollectionUrl } from '@/utilities/getCollectionUrl'

const textStateCss: Record<string, Record<string, React.CSSProperties>> = {
  fontSize: {
    'size-xs': { fontSize: 'var(--font-size-xs)' },
    'size-sm': { fontSize: 'var(--font-size-sm)' },
    'size-base': { fontSize: 'var(--font-size-base)' },
    'size-md': { fontSize: 'var(--font-size-md)' },
    'size-lg': { fontSize: 'var(--font-size-lg)' },
    'size-xl': { fontSize: 'var(--font-size-xl)' },
    'size-2xl': { fontSize: 'var(--font-size-2xl)' },
    'size-3xl': { fontSize: 'var(--font-size-3xl)' },
    'size-4xl': { fontSize: 'var(--font-size-4xl)' },
    'size-5xl': { fontSize: 'var(--font-size-5xl)' },
    'size-6xl': { fontSize: 'var(--font-size-6xl)' },
    'size-7xl': { fontSize: 'var(--font-size-7xl)' },
  },
  color: {
    'text-red': { color: 'oklch(0.577 0.245 27.325)' },
    'text-orange': { color: 'oklch(0.646 0.222 41.116)' },
    'text-yellow': { color: 'oklch(0.554 0.135 66.442)' },
    'text-green': { color: 'oklch(0.527 0.154 150.069)' },
    'text-blue': { color: 'oklch(0.546 0.245 262.881)' },
    'text-purple': { color: 'oklch(0.558 0.288 302.321)' },
    'text-pink': { color: 'oklch(0.592 0.249 0.584)' },
    'brand-primary': { color: 'var(--brand-primary)' },
    'brand-primary-light': { color: 'var(--brand-primary-light)' },
    'brand-secondary': { color: 'var(--brand-secondary)' },
    'brand-dark': { color: 'var(--brand-dark)' },
  },
  background: {
    'bg-red': { backgroundColor: 'oklch(0.704 0.191 22.216)' },
    'bg-orange': { backgroundColor: 'oklch(0.75 0.183 55.934)' },
    'bg-yellow': { backgroundColor: 'oklch(0.905 0.182 98.111)' },
    'bg-green': { backgroundColor: 'oklch(0.792 0.209 151.711)' },
    'bg-blue': { backgroundColor: 'oklch(0.707 0.165 254.624)' },
    'bg-purple': { backgroundColor: 'oklch(0.714 0.203 305.504)' },
    'bg-pink': { backgroundColor: 'oklch(0.718 0.202 349.761)' },
    'brand-primary': { backgroundColor: 'var(--brand-primary)' },
    'brand-primary-light': { backgroundColor: 'var(--brand-primary-light)' },
    'brand-secondary': { backgroundColor: 'var(--brand-secondary)' },
    'brand-dark': { backgroundColor: 'var(--brand-dark)' },
  },
}

function getTextStateStyles(nodeState: Record<string, string>): React.CSSProperties | null {
  const styles: React.CSSProperties = {}
  for (const [stateKey, stateValue] of Object.entries(nodeState)) {
    const stateValues = textStateCss[stateKey]
    if (!stateValues) continue
    const css = stateValues[stateValue]
    if (css) Object.assign(styles, css)
  }
  return Object.keys(styles).length > 0 ? styles : null
}

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode<
      | CTABlockProps
      | MediaBlockProps
      | BannerBlockProps
      | CodeBlockProps
      | FileLinkBlockProps
      | CollapsibleBlockProps
      | ImageBlockProps
      | ButtonLinkBlockProps
      | InlineIconBlockProps
      | QuickLinksBlockProps
    >

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') {
    throw new Error('Expected value to be an object')
  }
  const slug = (value as unknown as { slug: string }).slug
  return getCollectionUrl(relationTo, slug)
}

const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  list: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children })
    if (node.listType === 'check') {
      return (
        <div role="group" className="list-check">
          {children}
        </div>
      )
    }
    const NodeTag = node.tag as 'ul' | 'ol'
    return <NodeTag className={`list-${node.listType}`}>{children}</NodeTag>
  },
  listitem: ({ node, nodesToJSX, parent }) => {
    const hasSubLists = node.children.some((child: { type: string }) => child.type === 'list')
    const hasBlockNodes = node.children.some(
      (child: { type: string }) => child.type === 'block' || child.type === 'inlineBlock',
    )
    const children = nodesToJSX({ nodes: node.children })
    if ('listType' in parent && parent.listType === 'check') {
      const id = `check-${node.value}-${Math.random().toString(36).slice(2, 7)}`
      return (
        <div
          role="checkbox"
          aria-checked={node.checked ? 'true' : 'false'}
          className={`list-item-checkbox${node.checked ? ' list-item-checkbox-checked' : ' list-item-checkbox-unchecked'}${hasSubLists ? ' nestedListItem' : ''}`}
          tabIndex={-1}
        >
          {!hasSubLists && (
            <>
              <input checked={node.checked} id={id} readOnly type="checkbox" />
              <label htmlFor={id}>{children}</label>
            </>
          )}
          {hasSubLists && children}
        </div>
      )
    }
    return (
      <li
        className={cn(hasSubLists && 'nestedListItem', hasBlockNodes && 'listItemContainsBlock')}
        style={hasSubLists || hasBlockNodes ? { listStyleType: 'none' } : undefined}
        value={node.value}
      >
        {children}
      </li>
    )
  },
  text: ({ node }) => {
    const n = node as { text: string; format: number; $?: Record<string, string> }
    let text: React.ReactNode = n.text

    if (n.format & 1) text = <strong>{text}</strong>
    if (n.format & 2) text = <em>{text}</em>
    if (n.format & 4) text = <span style={{ textDecoration: 'line-through' }}>{text}</span>
    if (n.format & 8) text = <span style={{ textDecoration: 'underline' }}>{text}</span>
    if (n.format & 16) text = <code>{text}</code>
    if (n.format & 32) text = <sub>{text}</sub>
    if (n.format & 64) text = <sup>{text}</sup>

    const nodeState = n['$']
    if (nodeState) {
      const styles = getTextStateStyles(nodeState)
      if (styles) {
        text = <span style={styles}>{text}</span>
      }
    }

    return text
  },
  blocks: {
    banner: ({ node }) => (
      <div className="not-prose">
        <BannerBlock className="mb-4" {...node.fields} />
      </div>
    ),
    mediaBlock: ({ node }) => (
      <div className="not-prose">
        <MediaBlock
          className="col-start-1 col-span-3"
          imgClassName="m-0"
          {...node.fields}
          captionClassName="mx-auto max-w-[48rem]"
          enableGutter={false}
          disableInnerContainer={true}
        />
      </div>
    ),
    code: ({ node }) => <CodeBlock className="col-start-2" {...node.fields} />,
    cta: ({ node }) => (
      <div className="not-prose">
        <CallToActionBlock {...node.fields} />
      </div>
    ),
    fileLink: ({ node }) => <FileLinkBlockComponent className="pl-4" {...node.fields} />,
    collapsible: ({ node }) => (
      <div className="not-prose">
        <CollapsibleBlockComponent {...node.fields} />
      </div>
    ),
    image: ({ node }) => (
      <div className="not-prose">
        <ImageBlockComponent {...node.fields} />
      </div>
    ),
    buttonLink: ({ node }) => (
      <div className="not-prose">
        <ButtonLinkBlockComponent {...node.fields} />
      </div>
    ),
    inlineIcon: ({ node }) => <InlineIconComponent {...node.fields} />,
    contactReference: ({ node }: { node: { fields: Record<string, unknown> } }) => {
      const contacts = (node.fields.contacts || []) as Contact[]
      return (
        <div className="not-prose grid grid-cols-1 gap-4 my-4">
          {contacts.map((c) => (
            <ContactReferenceCard key={c.id} contact={c as Contact} locale="sk" />
          ))}
        </div>
      )
    },
    subjectReference: ({ node }: { node: { fields: Record<string, unknown> } }) => {
      const subjects = (node.fields.subjects || []) as Subject[]
      return (
        <div className="not-prose grid grid-cols-1 gap-4 my-4">
          {subjects.map((s) => (
            <SubjectReferenceCard key={s.id} subject={s as Subject} locale="sk" />
          ))}
        </div>
      )
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    noticeCard: ({ node }: any) => (
      <div className="not-prose">
        <NoticeCardBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    iconBlock: ({ node }: any) => (
      <div className="not-prose">
        <IconBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    featureCard: ({ node }: any) => (
      <div className="not-prose">
        <FeatureCardBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    testimonial: ({ node }: any) => (
      <div className="not-prose">
        <TestimonialBlockComponent {...node.fields} nestedRichText />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    heading: ({ node }: any) => (
      <div className="not-prose">
        <HeadingBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    table: ({ node }: any) => (
      <div className="not-prose">
        <TableBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    barList: ({ node }: any) => (
      <div className="not-prose">
        <BarListBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    statsBlock: ({ node }: any) => (
      <div className="not-prose">
        <StatsBlock {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pageLinks: ({ node }: any) => (
      <div className="not-prose">
        <PageLinksInner {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    quickLinks: ({ node }: any) => (
      <div className="not-prose">
        <QuickLinksBlock {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    logoGrid: ({ node }: any) => (
      <div className="not-prose">
        <LogoGridBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    eventList: ({ node }: any) => (
      <div className="not-prose">
        <EventListBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    timeline: ({ node }: any) => (
      <div className="not-prose">
        <TimelineBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    linkCard: ({ node }: any) => (
      <div className="not-prose">
        <LinkCardBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    iconCard: ({ node }: any) => (
      <div className="not-prose">
        <IconCardBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    imageLink: ({ node }: any) => (
      <div className="not-prose">
        <ImageLinkBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    compactCard: ({ node }: any) => (
      <div className="not-prose">
        <CompactCardBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    map: ({ node }: any) => (
      <div className="not-prose">
        <MapBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    documentPreview: ({ node }: any) => (
      <div className="not-prose">
        <DocumentPreviewBlockComponent {...node.fields} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    articleReference: ({ node }: any) => (
      <div className="not-prose">
        <ArticleReferenceBlockInner {...node.fields} nestedRichText />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    imageText: ({ node }: any) => (
      <div className="not-prose">
        <ImageTextBlockComponent {...node.fields} />
      </div>
    ),
  },
  inlineBlocks: {
    inlineIcon: ({ node }: { node: { fields: InlineIconBlockProps } }) => (
      <InlineIconComponent {...node.fields} />
    ),
    buttonLink: ({ node }: { node: { fields: ButtonLinkBlockProps } }) => (
      <span className="not-prose inline-block">
        <ButtonLinkBlockComponent {...node.fields} />
      </span>
    ),
    fileLink: ({ node }: { node: { fields: FileLinkBlockProps } }) => (
      <span className="not-prose inline-block">
        <FileLinkBlockComponent className="pl-4" {...node.fields} />
      </span>
    ),
  },
})

type Props = {
  data: DefaultTypedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = true, ...rest } = props
  return (
    <ConvertRichText
      converters={jsxConverters}
      className={cn(
        'payload-richtext',
        {
          container: enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md dark:prose-invert [&_.not-prose_a]:!no-underline [&_.not-prose_a]:!text-[inherit]':
            enableProse,
        },
        className,
      )}
      {...rest}
    />
  )
}
