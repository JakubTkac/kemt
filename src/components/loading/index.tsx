import React from 'react'
import { cn } from '@/utilities/ui'

type SkeletonProps = {
  className?: string
}

function SkeletonLine({ className }: SkeletonProps) {
  return <div className={cn('h-4 rounded-full bg-muted/70 animate-pulse', className)} />
}

function SkeletonBox({ className }: SkeletonProps) {
  return <div className={cn('rounded-2xl bg-muted/70 animate-pulse', className)} />
}

function SkeletonCircle({ className }: SkeletonProps) {
  return <div className={cn('rounded-full bg-muted/70 animate-pulse', className)} />
}

function ContentBlockFallback() {
  return (
    <div className="container mx-auto px-px-sm">
      <div className="space-y-4">
        <SkeletonLine className="h-5 w-32" />
        <SkeletonLine className="h-10 w-full max-w-3xl" />
        <SkeletonLine className="h-4 w-full" />
        <SkeletonLine className="h-4 w-[94%]" />
        <SkeletonLine className="h-4 w-[88%]" />
      </div>
    </div>
  )
}

function HeroFallback() {
  return (
    <div className="relative overflow-hidden bg-secondary/40">
      <div className="container mx-auto grid min-h-[420px] gap-8 px-px-sm py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-5">
          <SkeletonLine className="h-5 w-28" />
          <SkeletonLine className="h-12 w-full max-w-2xl" />
          <SkeletonLine className="h-12 w-[85%] max-w-xl" />
          <SkeletonLine className="h-4 w-full max-w-2xl" />
          <SkeletonLine className="h-4 w-[92%] max-w-xl" />
          <div className="flex flex-wrap gap-3 pt-3">
            <SkeletonBox className="h-11 w-36" />
            <SkeletonBox className="h-11 w-32" />
          </div>
        </div>
        <SkeletonBox className="min-h-[260px] w-full rounded-3xl lg:min-h-[360px]" />
      </div>
    </div>
  )
}

function MediaFallback() {
  return (
    <div className="container mx-auto px-px-sm">
      <SkeletonBox className="min-h-[240px] w-full rounded-3xl md:min-h-[420px]" />
    </div>
  )
}

function CardsGridFallback() {
  return (
    <div className="container mx-auto px-px-sm">
      <div className="space-y-6">
        <SkeletonLine className="h-10 w-64" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-3xl border border-border/60 p-6">
              <SkeletonBox className="mb-5 h-40 w-full" />
              <SkeletonLine className="mb-3 h-6 w-3/4" />
              <SkeletonLine className="mb-2 h-4 w-full" />
              <SkeletonLine className="h-4 w-[88%]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ListingFallback() {
  return (
    <div className="container mx-auto px-px-sm">
      <div className="space-y-8">
        <div className="space-y-4">
          <SkeletonLine className="h-10 w-72" />
          <SkeletonBox className="h-12 w-full max-w-xl" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-3xl border border-border/60 p-6">
              <div className="mb-5 flex items-center gap-4">
                <SkeletonCircle className="h-14 w-14" />
                <div className="w-full space-y-2">
                  <SkeletonLine className="h-5 w-2/3" />
                  <SkeletonLine className="h-4 w-1/2" />
                </div>
              </div>
              <SkeletonLine className="mb-2 h-4 w-full" />
              <SkeletonLine className="mb-2 h-4 w-[92%]" />
              <SkeletonLine className="h-4 w-[70%]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CalendarFallback() {
  return (
    <div className="container mx-auto px-px-sm">
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3">
          <SkeletonBox className="h-11 w-52" />
          <SkeletonBox className="h-11 w-40" />
        </div>
        <SkeletonBox className="min-h-[420px] w-full rounded-3xl" />
      </div>
    </div>
  )
}

function TableFallback() {
  return (
    <div className="container mx-auto px-px-sm">
      <div className="overflow-hidden rounded-3xl border border-border/60">
        <div className="grid grid-cols-4 gap-4 border-b border-border/60 p-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonLine key={index} className="h-5 w-full" />
          ))}
        </div>
        {Array.from({ length: 5 }).map((_, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-4 gap-4 border-b border-border/40 p-4 last:border-b-0">
            {Array.from({ length: 4 }).map((_, cellIndex) => (
              <SkeletonLine key={cellIndex} className="h-4 w-full" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function StatsFallback() {
  return (
    <div className="container mx-auto px-px-sm">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-3xl border border-border/60 p-6">
            <SkeletonLine className="mb-4 h-4 w-24" />
            <SkeletonLine className="mb-2 h-10 w-28" />
            <SkeletonLine className="h-4 w-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function BlockLoading({ blockType }: { blockType?: string }) {
  switch (blockType) {
    case 'hero':
      return <HeroFallback />
    case 'image':
    case 'mediaBlock':
    case 'map':
    case 'documentPreview':
      return <MediaFallback />
    case 'latestArticles':
    case 'articleListing':
    case 'contactListing':
    case 'subjectListing':
    case 'eventList':
    case 'pageLinks':
      return <ListingFallback />
    case 'quickLinks':
    case 'gallery':
    case 'logoGrid':
    case 'featureCard':
    case 'noticeCard':
    case 'linkCard':
    case 'iconCard':
    case 'compactCard':
    case 'imageLink':
    case 'testimonial':
    case 'articleReference':
    case 'contactReference':
    case 'subjectReference':
    case 'newsletter':
      return <CardsGridFallback />
    case 'calendarView':
      return <CalendarFallback />
    case 'table':
      return <TableFallback />
    case 'statsBlock':
      return <StatsFallback />
    default:
      return <ContentBlockFallback />
  }
}

export function GenericPageLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        <div className="space-y-3">
          <SkeletonLine className="h-4 w-40" />
          <SkeletonLine className="h-12 w-full max-w-3xl" />
        </div>
        <SkeletonBox className="min-h-[280px] w-full rounded-3xl" />
        <div className="space-y-4">
          <SkeletonLine className="h-4 w-full" />
          <SkeletonLine className="h-4 w-[95%]" />
          <SkeletonLine className="h-4 w-[90%]" />
          <SkeletonLine className="h-4 w-[82%]" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-3xl border border-border/60 p-6">
              <SkeletonBox className="mb-5 h-40 w-full" />
              <SkeletonLine className="mb-3 h-6 w-2/3" />
              <SkeletonLine className="h-4 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
