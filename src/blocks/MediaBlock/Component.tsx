import type { StaticImageData } from 'next/image'
import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'
import type { MediaBlock as MediaBlockProps } from '@/payload-types'
import { Media } from '../../components/Media'
import { ALIGNMENT_CLASSES, getModeStyles, type Fit, type SizeMode } from '@/utilities/imageSizing'

type Props = MediaBlockProps & {
  breakout?: boolean
  captionClassName?: string
  className?: string
  enableGutter?: boolean
  imgClassName?: string
  staticImage?: StaticImageData
  disableInnerContainer?: boolean
}

function getEmbedSrc(url: string): string | null {
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/)
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`

  const vimeoMatch = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/)
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`

  return null
}

export const MediaBlock: React.FC<Props> = (props) => {
  const {
    captionClassName,
    className,
    enableGutter = true,
    imgClassName,
    media,
    mediaType,
    embedUrl,
    sizeMode,
    width,
    height,
    aspectRatio,
    customRatio,
    widthPercent,
    fit,
    alignment,
    staticImage,
    disableInnerContainer,
  } = props

  let caption
  if (media && typeof media === 'object') caption = media.caption

  const isEmbed = mediaType === 'embed' && embedUrl
  const embedSrc = isEmbed ? getEmbedSrc(embedUrl) : null
  const isUploadedVideo = !isEmbed && typeof media === 'object' && media?.mimeType?.includes('video')
  const align = ALIGNMENT_CLASSES[alignment || 'center']

  // MediaBlock only supports 'fixed' and 'ratio' (no original — videos always need a box)
  const mode = (sizeMode || 'ratio') as SizeMode
  const styles = getModeStyles({
    mode,
    width,
    height,
    widthPercent,
    aspectRatio,
    customRatio,
    fit: fit as Fit | null | undefined,
  })

  return (
    <figure
      className={cn(
        '',
        {
          container: enableGutter,
        },
        className,
      )}
    >
      <div className={cn(align, styles.wrapperClassName, isUploadedVideo && 'overflow-visible')} style={styles.wrapperStyle}>
        {isEmbed && embedSrc ? (
          <iframe
            src={embedSrc}
            className="absolute inset-0 h-full w-full"
            style={{ border: 0 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            title="Embedded video"
          />
        ) : media || staticImage ? (
          <Media
            imgClassName={cn('h-full w-full', imgClassName)}
            resource={media}
            src={staticImage}
            videoPlayer
            // styles.imgStyle has objectFit + objectPosition for video element too
            videoClassName="h-full w-full"
            style={styles.imgStyle}
          />
        ) : null}
      </div>
      {caption && (
        <figcaption
          className={cn(
            'mt-6',
            {
              container: !disableInnerContainer,
            },
            captionClassName,
          )}
        >
          <RichText data={caption} enableGutter={false} />
        </figcaption>
      )}
    </figure>
  )
}
