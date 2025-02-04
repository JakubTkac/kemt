// app/search/page.tsx
import type { Metadata } from 'next'
import React from 'react'
import configPromise from '@payload-config'
import { getPayload, Where } from 'payload'
import Search, { SearchResult } from '@/search/Component'
import SearchInput from '@/search/SearchInput'

export const dynamic = 'force-dynamic'
export const revalidate = 600

// 👇 Explicitly avoid Next.js' weird type inference issues
interface PageProps {
  searchParams?: any
}

export default async function SearchPage({ searchParams }: PageProps) {
  const query = typeof searchParams?.q === 'string' ? searchParams.q : ''
  const payload = await getPayload({ config: configPromise })
  const pattern = query.trim() ? `%${query.trim()}%` : ''

  let whereClause: Where | undefined = undefined

  if (pattern !== '') {
    whereClause = {
      or: [
        { title: { like: pattern } },
        { 'meta.title': { like: pattern } }, // ✅ Use dot notation for nested fields
        { 'meta.description': { like: pattern } }, // ✅ Corrected meta description lookup
        { slug: { like: pattern } },
        { collection: { like: pattern } },
      ],
    }
  }

  const searchResults = await payload.find({
    collection: 'search',
    depth: 1,
    limit: 12,
    pagination: false,
    where: whereClause,
  })

  const results: SearchResult[] = searchResults.docs.map((doc: any) => ({
    id: doc.id,
    slug: doc.slug,
    title: doc.title,
    meta: doc.meta,
    collection: doc.collection,
  }))

  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Search Results</h1>
        <div className="mb-8">
          <SearchInput />
        </div>
        {results.length > 0 ? <Search results={results} /> : <p>No results found.</p>}
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Search | KEMT TUKE',
  }
}
