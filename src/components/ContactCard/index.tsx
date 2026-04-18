'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import type { Contact, Media } from '@/payload-types'
import { cn } from '@/utilities/ui'

const contactsPath: Record<string, string> = {
  sk: 'kontakty',
  en: 'contacts',
}

interface ContactCardProps {
  contact: Contact
  className?: string
  linkToDetail?: boolean
  phoneLabel?: string
  emailLabel?: string
}

export const ContactCard: React.FC<ContactCardProps> = ({
  contact,
  className,
  linkToDetail = true,
  phoneLabel,
  emailLabel,
}) => {
  const params = useParams()
  const locale = (params?.locale as string) || 'sk'
  const pathSegment = contactsPath[locale] || 'kontakty'
  const photo = contact.photo as Media | undefined
  const fullName =
    contact.fullName ||
    [contact.titlesBeforeName, contact.firstName, contact.lastName, contact.titlesAfterName]
      .filter(Boolean)
      .join(' ')

  const card = (
    <div
      className={cn(
        'bg-white p-3 sm:px-8 sm:py-4',
        linkToDetail && 'hover:shadow-md transition-shadow cursor-pointer',
        className,
      )}
    >
      {/* Photo + name/subtitle */}
      <div className="flex w-full min-w-0 items-center gap-5 align-middle">
        <div className="relative w-20 h-20 rounded-full overflow-hidden bg-muted flex-shrink-0">
          {photo?.url ? (
            <Image
              src={photo.url}
              alt={fullName}
              fill
              className="object-cover"
              sizes="80px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xl font-semibold">
              {contact.firstName?.[0] || ''}
              {contact.lastName?.[0] || ''}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="break-words font-bold text-foreground leading-tight">{fullName}</span>
          {contact.subtitle && (
            <span className="text-sm text-muted-foreground leading-tight">{contact.subtitle}</span>
          )}
        </div>
      </div>

      {/* Separator + phone/email */}
      {(contact.phone || contact.email) && (
        <>
          <hr className="my-4 border-border" />
          <div className="flex flex-col md:flex-row md:gap-[30px] lg:ms-[120px]">
            {contact.phone && (
              <div>
                <h3 className="text-[10px] font-normal text-primary">{phoneLabel || 'Telefónne číslo'}</h3>
                <div className="text-sm text-foreground pt-1">{contact.phone}</div>
              </div>
            )}
            {contact.email && (
              <div className="mt-2 md:mt-0">
                <h3 className="text-[10px] font-normal text-primary">{emailLabel || 'E-mail'}</h3>
                <div className="text-sm text-foreground pt-1">{contact.email}</div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )

  if (linkToDetail && contact.slug) {
    return (
      <Link href={`/archive/${pathSegment}/${contact.slug}`} className="block group">
        {card}
      </Link>
    )
  }

  return card
}
