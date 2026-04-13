import React from 'react'
import Link from 'next/link'
import type { EventListBlock } from '@/payload-types'
import { getCollectionUrl, type LinkableCollection } from '@/utilities/getCollectionUrl'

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

export const EventListBlockComponent: React.FC<EventListBlock & { locale?: string }> = ({
  events,
  showMonthHeadings = true,
  locale = 'sk',
}) => {
  if (!events || events.length === 0) return null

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
    <div className="container mx-auto px-4">
      <div className="flex w-full flex-col gap-7">
        {groups.map((group) => (
          <div key={group.label} className="flex w-full flex-col gap-0">
            {/* Month heading with primary left border */}
            {showMonthHeadings && (
              <h3 className="mb-4 border-l-4 border-primary pl-4 text-xl font-bold md:text-2xl">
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
                <div className="flex gap-8 bg-secondary px-5 py-4 sm:py-[18px] sm:pr-10 sm:pl-8">
                  {/* Date */}
                  <div className="flex w-[100px] shrink-0 items-center justify-center border-r border-black/20 py-2 pr-5">
                    <span className="text-lg font-semibold sm:text-xl">
                      {formatDay(event.date)}
                    </span>
                  </div>

                  {/* Title + description */}
                  <div className="flex w-full flex-col gap-1">
                    <span className="text-base font-semibold md:text-xl">{event.title}</span>
                    {event.description && (
                      <p className="text-sm text-foreground">{event.description}</p>
                    )}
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
