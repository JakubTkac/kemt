'use client'

import React, { useState, useMemo, useCallback, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Contact, ContactCategory } from '@/payload-types'
import { ContactCard } from '@/components/ContactCard'
import { Search, X } from 'lucide-react'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { toSlug } from '@/utilities/toSlug'

interface ContactListingClientProps {
  heading: string
  searchPlaceholder?: string
  uncategorizedLabel?: string
  noResultsLabel?: string
  phoneLabel?: string
  emailLabel?: string
  contacts: Contact[]
  categories: ContactCategory[]
}

const UNCATEGORIZED_ID = 'uncategorized'

export const ContactListingClient: React.FC<ContactListingClientProps> = ({
  heading,
  searchPlaceholder = 'Hľadať kontakt...',
  uncategorizedLabel = 'Nezaradené',
  noResultsLabel,
  phoneLabel,
  emailLabel,
  contacts,
  categories,
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const ui = useUiTranslations()

  // Read initial category from URL
  const categoryParam = searchParams.get('category')
  const [selectedCategory, setSelectedCategory] = useState<number | string | null>(
    categoryParam === UNCATEGORIZED_ID
      ? UNCATEGORIZED_ID
      : categoryParam
        ? Number(categoryParam)
        : null,
  )
  const [searchQuery, setSearchQuery] = useState('')

  const selectCategory = useCallback(
    (id: number | string | null) => {
      setSelectedCategory(id)
      const params = new URLSearchParams(searchParams.toString())
      if (id !== null) {
        params.set('category', String(id))
      } else {
        params.delete('category')
      }
      const qs = params.toString()
      router.replace(qs ? `?${qs}` : '?', { scroll: false })
    },
    [router, searchParams],
  )

  // Sync with browser back/forward
  useEffect(() => {
    const param = searchParams.get('category')
    if (param === UNCATEGORIZED_ID) {
      setSelectedCategory(UNCATEGORIZED_ID)
    } else if (param) {
      setSelectedCategory(Number(param))
    } else {
      setSelectedCategory(null)
    }
  }, [searchParams])

  const filteredContacts = useMemo(() => {
    let result = contacts

    // Filter by category
    if (selectedCategory === UNCATEGORIZED_ID) {
      result = result.filter((contact) => {
        if (!contact.category) return true
        const cats = Array.isArray(contact.category) ? contact.category : [contact.category]
        return cats.length === 0
      })
    } else if (selectedCategory !== null) {
      result = result.filter((contact) => {
        if (!contact.category) return false
        const cats = Array.isArray(contact.category) ? contact.category : [contact.category]
        return cats.some((cat) => {
          const catId = typeof cat === 'object' ? cat.id : cat
          return catId === selectedCategory
        })
      })
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      result = result.filter((contact) => {
        const searchableFields = [
          contact.fullName,
          contact.firstName,
          contact.lastName,
          contact.email,
          contact.subtitle,
          contact.titlesBeforeName,
          contact.titlesAfterName,
        ]
        return searchableFields.some((field) => field && field.toLowerCase().includes(q))
      })
    }

    return result
  }, [contacts, selectedCategory, searchQuery])

  const CategoryButton: React.FC<{
    id: number | string
    label: string
    className?: string
  }> = ({ id, label, className }) => {
    const isSelected = selectedCategory === id
    return (
      <button
        type="button"
        onClick={() => selectCategory(isSelected ? null : id)}
        className={`cursor-pointer px-px py-py text-left text-block-base transition-colors border-b border-border flex items-center justify-between gap-2 ${
          isSelected
            ? 'bg-primary text-primary-foreground font-semibold'
            : 'text-foreground hover:bg-card'
        } ${className || ''}`}
      >
        <span>{label}</span>
        {isSelected && <X className="w-4 h-4 flex-shrink-0" />}
      </button>
    )
  }

  const MobileCategoryButton: React.FC<{
    id: number | string
    label: string
  }> = ({ id, label }) => {
    const isSelected = selectedCategory === id
    return (
      <li className="flex-shrink-0">
        <button
          type="button"
          onClick={() => selectCategory(isSelected ? null : id)}
          className={`cursor-pointer px-px py-py text-block-sm whitespace-nowrap transition-colors flex items-center gap-2 ${
            isSelected
              ? 'bg-primary text-primary-foreground font-semibold'
              : 'text-foreground hover:bg-card'
          }`}
        >
          <span>{label}</span>
          {isSelected && <X className="w-3.5 h-3.5 flex-shrink-0" />}
        </button>
      </li>
    )
  }

  return (
    <section className="container mx-auto px-px-sm" aria-label={heading || ui.contactCategoriesAriaLabel || 'Contacts'}>
      {/* Heading + search */}
      <div className="flex flex-col gap-sp-xl sm:flex-row sm:items-end sm:justify-between">
        <h2 id={heading ? toSlug(heading) : undefined} className="text-2xl lg:text-3xl font-bold text-foreground sr-only sm:not-sr-only">
          {heading}
        </h2>

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full sm:max-w-md"
        >
          <label htmlFor="contact-search" className="sr-only">
            {searchPlaceholder}
          </label>
          <input
            id="contact-search"
            type="search"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-14 min-w-0 flex-1 bg-secondary px-px-sm text-block-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="submit"
            className="h-14 w-14 flex items-center justify-center bg-foreground text-background flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={searchPlaceholder || ui.searchAriaLabel || 'Search'}
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* Mobile: horizontal scrollable categories */}
      <nav aria-label={ui.contactCategoriesAriaLabel || 'Contact categories'} className="sm:hidden mt-sp-md">
        <ul className="flex flex-row gap-sp overflow-auto pb-2">
          {categories.map((cat) => (
            <MobileCategoryButton key={cat.id} id={cat.id} label={cat.title} />
          ))}
          <MobileCategoryButton id={UNCATEGORIZED_ID} label={uncategorizedLabel} />
        </ul>
      </nav>

      {/* Sidebar fluidly scales between 140px and 280px so it doesn't eat half the row at narrow sm viewports (640px). */}
      <div className="grid grid-cols-1 gap-sp-lg sm:grid-cols-[clamp(140px,22vw,280px)_1fr] mt-sp-md sm:mt-sp-xl lg:gap-sp-xl">
        {/* Desktop sidebar */}
        <aside className="hidden sm:block">
          <nav aria-label={ui.contactCategoriesAriaLabel || 'Contact categories'}>
            <div className="flex flex-col border-b border-border">
              {categories.map((cat) => (
                <CategoryButton key={cat.id} id={cat.id} label={cat.title} />
              ))}
              <CategoryButton id={UNCATEGORIZED_ID} label={uncategorizedLabel} />
            </div>
          </nav>
        </aside>

        {/* Contact cards */}
        <div className="min-w-0">
          <div className="rounded-lg bg-card px-px py-py-md">
            <h3 className="text-block-lg font-bold text-foreground mb-sp-md">{heading}</h3>

            {filteredContacts.length > 0 ? (
              <div className="flex flex-col gap-sp-md">
                {filteredContacts.map((contact) => (
                  <ContactCard key={contact.id} contact={contact} phoneLabel={phoneLabel} emailLabel={emailLabel} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground py-section text-center">{noResultsLabel || 'Žiadne kontakty.'}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
