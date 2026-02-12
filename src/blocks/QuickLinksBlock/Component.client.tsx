'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { QuickLinksBlock as QuickLinksBlockType, Media } from '@/payload-types'
import { ArrowRight } from 'lucide-react'

interface QuickLinksClientProps {
  block: QuickLinksBlockType
}

function ImageCard({ item }: { item: QuickLinksBlockType['items'][number] }) {
  const image = item.image as Media | undefined

  return (
    <Link
      href={item.url || '#'}
      className="group relative block aspect-[4/3] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      {/* Background image */}
      {image?.url ? (
        <Image
          src={image.url}
          alt={image.alt || item.title || ''}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ) : (
        <div className="absolute inset-0 bg-muted" />
      )}

      {/* Label overlay — top-left */}
      <div className="absolute top-0 left-0 flex items-stretch">
        <span className="bg-primary-foreground/90 text-surface px-4 py-2 text-sm font-bold leading-snug">
          {item.title}
        </span>
        <span
          className="bg-primary flex items-center justify-center w-10 transition-transform duration-300 ease-out group-hover:translate-x-2"
          aria-hidden="true"
        >
          <ArrowRight className="w-4 h-4 text-primary-foreground" />
        </span>
      </div>
    </Link>
  )
}

function TextCard({ item }: { item: QuickLinksBlockType['items'][number] }) {
  return (
    <Link
      href={item.url || '#'}
      className="group relative flex flex-col bg-secondary overflow-hidden h-full min-h-[200px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl lg:text-2xl font-bold text-secondary-foreground leading-tight mb-3">
          {item.title}
        </h3>
        {item.description && (
          <p className="text-sm text-secondary-foreground/60 leading-relaxed">{item.description}</p>
        )}
      </div>

      {/* Arrow pinned flush to bottom-left corner */}
      <span
        className="absolute bottom-0 left-0 inline-flex items-center justify-center w-10 h-10 bg-primary transition-opacity duration-200 group-hover:opacity-0"
        aria-hidden="true"
      >
        <ArrowRight className="w-5 h-5 text-primary-foreground" />
      </span>

      {/* Hover: full-width gold bar with title + arrow — slides from left */}
      <div className="absolute bottom-0 left-0 right-0 bg-primary flex items-center justify-between px-6 py-3 -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0">
        <span className="text-sm font-bold text-primary-foreground">{item.title}</span>
        <ArrowRight className="w-5 h-5 text-primary-foreground flex-shrink-0" aria-hidden="true" />
      </div>
    </Link>
  )
}

export const QuickLinksClient: React.FC<QuickLinksClientProps> = ({ block }) => {
  const { items } = block ?? {}

  if (!items || items.length === 0) return null

  const imageItems = items.filter((item) => item.variant === 'image')
  const textItems = items.filter((item) => item.variant === 'text')

  // Split image items into two columns for desktop masonry
  const col1 = imageItems.filter((_, i) => i % 2 === 0)
  const col2 = imageItems.filter((_, i) => i % 2 === 1)

  return (
    <section className="container mx-auto px-4">
      {/* ─── Desktop (lg+): 3-column masonry ─── */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-5">
        {/* Column 1 — even image cards */}
        <div className="flex flex-col gap-5">
          {col1.map((item, i) => (
            <ImageCard key={`col1-${i}`} item={item} />
          ))}
        </div>

        {/* Column 2 — odd image cards */}
        <div className="flex flex-col gap-5">
          {col2.map((item, i) => (
            <ImageCard key={`col2-${i}`} item={item} />
          ))}
        </div>

        {/* Column 3 — text card(s) */}
        <div className="flex flex-col gap-5">
          {textItems.map((item, i) => (
            <TextCard key={`text-${i}`} item={item} />
          ))}
        </div>
      </div>

      {/* ─── Tablet (md to lg): 2-column grid + text below ─── */}
      <div className="hidden md:grid md:grid-cols-2 lg:hidden gap-5">
        {imageItems.map((item, i) => (
          <ImageCard key={`tab-img-${i}`} item={item} />
        ))}
        {textItems.map((item, i) => (
          <div key={`tab-text-${i}`} className="col-span-2">
            <TextCard item={item} />
          </div>
        ))}
      </div>

      {/* ─── Mobile (below md): single column ─── */}
      <div className="flex flex-col gap-5 md:hidden">
        {imageItems.map((item, i) => (
          <ImageCard key={`mob-img-${i}`} item={item} />
        ))}
        {textItems.map((item, i) => (
          <TextCard key={`mob-text-${i}`} item={item} />
        ))}
      </div>
    </section>
  )
}
