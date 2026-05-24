import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Contact, Media } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { cn } from '@/utilities/ui'

const contactsPath: Record<string, string> = {
  sk: 'kontakty',
  en: 'contacts',
}

export function ContactReferenceCard({ contact, locale }: { contact: Contact; locale: string }) {
  const photo = contact.photo as Media | undefined
  const fullName =
    contact.fullName ||
    [contact.titlesBeforeName, contact.firstName, contact.lastName, contact.titlesAfterName]
      .filter(Boolean)
      .join(' ')
  const pathSegment = contactsPath[locale] || 'kontakty'
  const href = contact.slug ? `/archive/${pathSegment}/${contact.slug}` : null

  const card = (
    <div className="group flex w-full min-w-0 items-center gap-sp align-middle">
      <div className="relative w-element-lg h-element-lg flex-shrink-0 rounded-full overflow-hidden bg-muted">
        {photo?.url ? (
          <Image
            src={getMediaUrl(photo.url, photo.updatedAt)}
            alt={fullName}
            fill
            className="object-cover"
            sizes="100px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-block-lg font-semibold">
            {contact.firstName?.[0] || ''}
            {contact.lastName?.[0] || ''}
          </div>
        )}
        {href && (
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-primary opacity-0 group-hover:opacity-90 transition-opacity">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-block-lg font-bold text-foreground leading-tight">{fullName}</span>
        {contact.subtitle && (
          <span className="text-block-sm text-muted-foreground">{contact.subtitle}</span>
        )}
      </div>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="no-underline">
        {card}
      </Link>
    )
  }

  return card
}

export const ContactReferenceBlockComponent: React.FC<{
  contacts?: (Contact | number)[]
  locale?: string
  nestedRichText?: boolean
}> = ({ contacts, locale = 'sk', nestedRichText = false }) => {
  if (!contacts || contacts.length === 0) return null

  const populated = contacts.filter((c): c is Contact => typeof c !== 'number')

  if (populated.length === 0) return null

  return (
    <div className={cn(!nestedRichText && 'container mx-auto px-px-sm')}>
      <div
        className={cn(
          'grid grid-cols-1 gap-sp-md',
          !nestedRichText && 'md:grid-cols-2 xl:grid-cols-3',
        )}
      >
        {populated.map((contact) => (
          <ContactReferenceCard key={contact.id} contact={contact} locale={locale} />
        ))}
      </div>
    </div>
  )
}
