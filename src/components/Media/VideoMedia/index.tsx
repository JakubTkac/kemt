'use client'

import { cn } from '@/utilities/ui'
import React, { useEffect, useRef, useState } from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaUrl } from '@/utilities/getMediaUrl'

export const VideoMedia: React.FC<MediaProps> = (props) => {
  const { onClick, resource, videoClassName, videoPlayer } = props

  const videoRef = useRef<HTMLVideoElement>(null)
  const [allowAutoplay, setAllowAutoplay] = useState(false)

  useEffect(() => {
    const { current: video } = videoRef
    if (video) {
      video.addEventListener('suspend', () => {
        // setShowFallback(true);
      })
    }
  }, [])

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktopViewport =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1280px)').matches
    const saveData =
      typeof navigator !== 'undefined' &&
      'connection' in navigator &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)

    setAllowAutoplay(desktopViewport && !reducedMotion && !saveData)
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
        autoPlay={allowAutoplay}
        className={cn(videoClassName)}
        controls={!allowAutoplay}
        loop
        muted
        onClick={onClick}
        playsInline
        preload={allowAutoplay ? 'metadata' : 'none'}
        ref={videoRef}
      >
        <source src={src} />
        <track kind="captions" default />
      </video>
    )
  }

  return null
}
