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
import { cn } from '@/utilities/ui'
import { getCollectionUrl } from '@/utilities/getCollectionUrl'

// CSS lookup for TextStateFeature — mirrors defaultColors from @payloadcms/richtext-lexical
// We inline the values to avoid importing the server-heavy barrel export
const textStateCss: Record<string, Record<string, React.CSSProperties>> = {
  color: {
    'text-red': { color: 'oklch(0.577 0.245 27.325)' },
    'text-orange': { color: 'oklch(0.646 0.222 41.116)' },
    'text-yellow': { color: 'oklch(0.554 0.135 66.442)' },
    'text-green': { color: 'oklch(0.527 0.154 150.069)' },
    'text-blue': { color: 'oklch(0.546 0.245 262.881)' },
    'text-purple': { color: 'oklch(0.558 0.288 302.321)' },
    'text-pink': { color: 'oklch(0.592 0.249 0.584)' },
  },
  background: {
    'bg-red': { backgroundColor: 'oklch(0.704 0.191 22.216)' },
    'bg-orange': { backgroundColor: 'oklch(0.75 0.183 55.934)' },
    'bg-yellow': { backgroundColor: 'oklch(0.905 0.182 98.111)' },
    'bg-green': { backgroundColor: 'oklch(0.792 0.209 151.711)' },
    'bg-blue': { backgroundColor: 'oklch(0.707 0.165 254.624)' },
    'bg-purple': { backgroundColor: 'oklch(0.714 0.203 305.504)' },
    'bg-pink': { backgroundColor: 'oklch(0.718 0.202 349.761)' },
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
  | SerializedBlockNode<CTABlockProps | MediaBlockProps | BannerBlockProps | CodeBlockProps | FileLinkBlockProps | CollapsibleBlockProps | ImageBlockProps | ButtonLinkBlockProps | InlineIconBlockProps>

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
  // Override list/listitem to fix ARIA: checklist uses div[role=group] instead of ul
  list: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children })
    if (node.listType === 'check') {
      return <div role="group" className="list-check">{children}</div>
    }
    const NodeTag = node.tag as 'ul' | 'ol'
    return <NodeTag className={`list-${node.listType}`}>{children}</NodeTag>
  },
  listitem: ({ node, nodesToJSX, parent }) => {
    const hasSubLists = node.children.some((child: { type: string }) => child.type === 'list')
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
        className={hasSubLists ? 'nestedListItem' : undefined}
        style={hasSubLists ? { listStyleType: 'none' } : undefined}
        value={node.value}
      >
        {children}
      </li>
    )
  },
  text: ({ node }) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const n = node as any
    let text: React.ReactNode = n.text

    if (n.format & 1) text = <strong>{text}</strong>
    if (n.format & 2) text = <em>{text}</em>
    if (n.format & 4) text = <span style={{ textDecoration: 'line-through' }}>{text}</span>
    if (n.format & 8) text = <span style={{ textDecoration: 'underline' }}>{text}</span>
    if (n.format & 16) text = <code>{text}</code>
    if (n.format & 32) text = <sub>{text}</sub>
    if (n.format & 64) text = <sup>{text}</sup>

    // Handle TextStateFeature colors stored under "$" key
    const nodeState = n['$'] as Record<string, string> | undefined
    if (nodeState) {
      const styles = getTextStateStyles(nodeState)
      if (styles) {
        text = <span style={styles}>{text}</span>
      }
    }

    return text
  },
  blocks: {
    banner: ({ node }) => <BannerBlock className="mb-4" {...node.fields} />,
    mediaBlock: ({ node }) => (
      <MediaBlock
        className="col-start-1 col-span-3"
        imgClassName="m-0"
        {...node.fields}
        captionClassName="mx-auto max-w-[48rem]"
        enableGutter={false}
        disableInnerContainer={true}
      />
    ),
    code: ({ node }) => <CodeBlock className="col-start-2" {...node.fields} />,
    cta: ({ node }) => <CallToActionBlock {...node.fields} />,
    fileLink: ({ node }) => <FileLinkBlockComponent className="pl-4" {...node.fields} />,
    collapsible: ({ node }) => <CollapsibleBlockComponent {...node.fields} />,
    image: ({ node }) => <ImageBlockComponent {...node.fields} />,
    buttonLink: ({ node }) => <ButtonLinkBlockComponent {...node.fields} />,
    inlineIcon: ({ node }) => <InlineIconComponent {...node.fields} />,
    contactReference: ({ node }: { node: { fields: Record<string, unknown> } }) => {
      const contacts = (node.fields.contacts || []) as { id: number; firstName?: string; lastName?: string; titlesBeforeName?: string; titlesAfterName?: string; fullName?: string; subtitle?: string; email?: string; phone?: string; photo?: unknown; slug?: string }[]
      return (
        <div className="grid gap-4 sm:grid-cols-2 my-4">
          {contacts.map((c) => (
            <ContactReferenceCard key={c.id} contact={c as any} locale="sk" />
          ))}
        </div>
      )
    },
    subjectReference: ({ node }: { node: { fields: Record<string, unknown> } }) => {
      const subjects = (node.fields.subjects || []) as { id: number; name?: string; code?: string; abbreviation?: string; slug?: string; credits?: number; semester?: string }[]
      return (
        <div className="grid gap-4 sm:grid-cols-2 my-4">
          {subjects.map((s) => (
            <SubjectReferenceCard key={s.id} subject={s as any} locale="sk" />
          ))}
        </div>
      )
    },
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
          'mx-auto prose md:prose-md dark:prose-invert': enableProse,
        },
        className,
      )}
      {...rest}
    />
  )
}
