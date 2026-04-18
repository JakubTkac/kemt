import React from 'react'
import Link from 'next/link'
import type { EventListBlock } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'
import { toSlug } from '@/utilities/toSlug'

const monthNames: Record<string, string[]> = {
  sk: [
    'Január', 'Február', 'Marec', 'Apríl', 'Máj', 'Jún',
    'Júl', 'August', 'September', 'Október', 'November', 'December',
  ],
  en: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
}

function formatDay(dateStr: string): string {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  return `${day}. ${month}.`
}

function getMonthYear(dateStr: string, locale: string): string {
  const d = new Date(dateStr)
  const names = monthNames[locale] || monthNames.sk
  return `${names[d.getMonth()]} ${d.getFullYear()}`
}

// dateCol uses smaller width on mobile (cramped column space) and scales up at md+
const eventSizeClasses = {
  xs: {
    row: 'gap-sp-xs bg-secondary px-px-xs py-py-xs sm:gap-sp-sm sm:pr-px-sm sm:pl-px-sm',
    dateCol: 'w-element-xs shrink-0 items-center justify-center border-r border-black/20 py-1 pr-px-xs',
    date: 'text-block-xs font-semibold sm:text-block-base',
    title: 'text-block-sm font-semibold md:text-block-base break-words',
    desc: 'text-block-xs text-foreground break-words',
  },
  sm: {
    row: 'gap-sp-xs bg-secondary px-px-xs py-py-xs sm:gap-sp-md sm:px-px-sm sm:py-py-sm sm:pr-px-md sm:pl-px-sm',
    dateCol: 'w-element-xs shrink-0 items-center justify-center border-r border-black/20 py-1 pr-px-xs sm:w-element-sm sm:py-2 sm:pr-px-sm',
    date: 'text-block-xs font-semibold sm:text-block-base md:text-block-lg',
    title: 'text-block-base font-semibold md:text-block-lg break-words',
    desc: 'text-block-sm text-foreground break-words',
  },
  md: {
    row: 'gap-sp-sm bg-secondary px-px-xs py-py-xs sm:gap-sp-lg sm:px-px sm:py-py sm:pr-px-xl sm:pl-px-lg',
    dateCol: 'w-element-sm shrink-0 items-center justify-center border-r border-black/20 py-1 pr-px-xs sm:w-element-lg sm:py-2 sm:pr-px',
    date: 'text-block-sm font-semibold sm:text-block-md md:text-block-lg',
    title: 'text-block-base font-semibold md:text-block-xl break-words',
    desc: 'text-block-sm text-foreground break-words',
  },
  lg: {
    row: 'gap-sp-sm bg-secondary px-px-sm py-py-sm sm:gap-sp-xl sm:px-px-md sm:py-py-md sm:pr-px-xl sm:pl-px-xl',
    dateCol: 'w-element shrink-0 items-center justify-center border-r border-black/20 py-2 pr-px-sm sm:w-element-xl sm:py-3 sm:pr-px-md',
    date: 'text-block-base font-semibold sm:text-block-lg md:text-block-xl',
    title: 'text-block-lg font-semibold md:text-block-2xl break-words',
    desc: 'text-block-base text-foreground break-words',
  },
} as const

export const EventListBlockComponent: React.FC<EventListBlock & { locale?: string }> = ({
  heading,
  events,
  showMonthHeadings = true,
  size: sizeProp,
  locale = 'sk',
}) => {
  if (!events || events.length === 0) return null

  const size = sizeProp ?? 'md'
  const s = eventSizeClasses[(size as keyof typeof eventSizeClasses)] || eventSizeClasses.md

  // Sort events by date
  const sorted = [...events].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  )

  // Group by month
  const groups: { label: string; items: typeof sorted }[] = []
  for (const event of sorted) {
    const label = getMonthYear(event.date, locale)
    const last = groups[groups.length - 1]
    if (last && last.label === label) {
      last.items.push(event)
    } else {
      groups.push({ label, items: [event] })
    }
  }

  return (
    <div className="container mx-auto px-px-sm">
      {heading && (
        <h2
          id={toSlug(heading)}
          className="mb-sp-lg border-l-[length:var(--bar)] border-primary pl-accent-indent text-block-lg md:text-block-xl font-bold text-foreground scroll-mt-28"
        >
          <a href={`#${toSlug(heading)}`}>{heading}</a>
        </h2>
      )}
      <div className="flex w-full flex-col gap-sp-md">
        {groups.map((group) => (
          <div key={group.label} className="flex w-full flex-col gap-0">
            {/* Month heading with primary left border */}
            {showMonthHeadings && (
              <h3 className="mb-4 border-l-[length:var(--bar)] border-primary pl-accent-indent text-block-lg font-bold md:text-block-xl">
                {group.label}
              </h3>
            )}

            {group.items.map((event, index) => {
              const href = event.enableLink
                ? event.link?.type === 'reference' &&
                  typeof event.link.reference?.value === 'object' &&
                  event.link.reference.value.slug
                  ? getCollectionUrl(
                      event.link.reference.relationTo as LinkableCollection,
                      event.link.reference.value.slug,
                    )
                  : event.link?.url || undefined
                : undefined

              const newTabProps = event.link?.newTab
                ? { target: '_blank' as const, rel: 'noopener noreferrer' }
                : {}

              const content = (
                <div className={`flex ${s.row}`}>
                  {/* Date */}
                  <div className={`flex ${s.dateCol}`}>
                    <time dateTime={event.date} className={s.date}>
                      {formatDay(event.date)}
                    </time>
                  </div>

                  {/* Title + description */}
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className={s.title}>{event.title}</span>
                    {event.description && <p className={s.desc}>{event.description}</p>}
                  </div>
                </div>
              )

              if (href) {
                return (
                  <Link
                    key={event.id || index}
                    href={href}
                    className="no-underline transition-opacity hover:opacity-80"
                    {...newTabProps}
                  >
                    {content}
                  </Link>
                )
              }

              return (
                <div key={event.id || index}>
                  {content}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
