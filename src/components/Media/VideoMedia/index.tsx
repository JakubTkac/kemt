'use client'

import { cn } from '@/utilities/ui'
import React, { useEffect, useRef, useState } from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaUrl } from '@/utilities/getMediaUrl'

export const VideoMedia: React.FC<MediaProps> = (props) => {
  const { onClick, resource, style, videoClassName, videoPlayer } = props

  const videoRef = useRef<HTMLVideoElement>(null)
  const [showFallback, setShowFallback] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const handleSuspend = () => {
      setShowFallback(true)
    }
    video.addEventListener('suspend', handleSuspend)
    return () => {
      video.removeEventListener('suspend', handleSuspend)
    }
  }, [])

  if (resource && typeof resource === 'object') {
    const { filename } = resource
    const src = getMediaUrl(`/media/${filename}`)

    if (videoPlayer || showFallback) {
      return (
        <video
          className={cn('block w-full rounded', videoClassName)}
          controls
          preload="metadata"
          src={src}
          onClick={onClick}
          playsInline
          ref={videoRef}
          style={style}
        >
          <source src={src} />
          <track kind="captions" srcLang="sk" label="Slovenčina" default />
        </video>
      )
    }

    return (
      <video
        className={cn('block w-full rounded', videoClassName)}
        controls
        src={src}
        onClick={onClick}
        playsInline
        preload="metadata"
        ref={videoRef}
        style={style}
      >
        <source src={src} />
        <track kind="captions" default />
      </video>
    )
  }

  return null
}
