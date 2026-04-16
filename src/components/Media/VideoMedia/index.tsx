'use client'

import { cn } from '@/utilities/ui'
import React, { useEffect, useRef } from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaUrl } from '@/utilities/getMediaUrl'

export const VideoMedia: React.FC<MediaProps> = (props) => {
  const { onClick, resource, videoClassName, videoPlayer } = props

  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const { current: video } = videoRef
    if (video) {
      video.addEventListener('suspend', () => {
        // setShowFallback(true);
      })
    }
  }, [])

  if (resource && typeof resource === 'object') {
    const { filename } = resource
    const src = getMediaUrl(`/media/${filename}`)

    if (videoPlayer) {
      return (
        <video
          className={cn('w-full rounded', videoClassName)}
          controls
          preload="metadata"
          onClick={onClick}
          playsInline
          ref={videoRef}
        >
          <source src={src} />
          <track kind="captions" srcLang="sk" label="Slovenčina" default />
        </video>
      )
    }

    return (
      <video
        autoPlay
        className={cn(videoClassName)}
        controls={false}
        loop
        muted
        onClick={onClick}
        playsInline
        ref={videoRef}
      >
        <source src={src} />
        <track kind="captions" default />
      </video>
    )
  }

  return null
}
