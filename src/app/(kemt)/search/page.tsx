import type { Metadata } from 'next/types'
import { CollectionArchive } from '@/components/CollectionArchive'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import { Search } from '@/search/Component'
import PageClient from './page.client'
import { CardPostData } from '@/components/Card'

type Args = {
  searchParams: Promise<{
    q: string
  }>
}

export default async function Page({ searchParams: searchParamsPromise }: Args) {
  const { q: query } = await searchParamsPromise
  const payload = await getPayload({ config: configPromise })

  // Query the "search" collection (e.g. posts or a global search index)
  const postsPromise = payload.find({
    collection: 'search',
    depth: 1,
    limit: 12,
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
    pagination: false,
    ...(query
      ? {
          where: {
            or: [
              { title: { like: query } },
              { 'meta.description': { like: query } },
              { 'meta.title': { like: query } },
              { slug: { like: query } },
            ],
          },
        }
      : {}),
  })

  // Query the employees collection
  const employeesPromise = payload.find({
    collection: 'employees',
    depth: 1,
    limit: 12,
    select: {
      title: true,
      slug: true,
      meta: true,
      // Add other fields if needed
    },
    pagination: false,
    ...(query
      ? {
          where: {
            or: [
              { title: { like: query } },
              { description: { like: query } },
              { 'meta.title': { like: query } },
              { slug: { like: query } },
            ],
          },
        }
      : {}),
  })

  // Await both queries in parallel
  const [postsResults, employeesResults] = await Promise.all([postsPromise, employeesPromise])

  // Add a property to indicate the source collection
  const postsWithCollection = postsResults.docs.map((doc: any) => ({
    ...doc,
    collection: 'posts',
  }))
  const employeesWithCollection = employeesResults.docs.map((doc: any) => ({
    ...doc,
    collection: 'employees',
  }))

  // Combine the results
  const combinedDocs = [...postsWithCollection, ...employeesWithCollection]
  const totalDocs = postsResults.totalDocs + employeesResults.totalDocs

  return (
    <div className="pt-24 pb-24">
      <PageClient />
      <div className="container mb-16">
        <div className="prose dark:prose-invert max-w-none text-center">
          <h1 className="mb-8 lg:mb-16">Search</h1>
          <div className="max-w-[50rem] mx-auto">
            <Search />
          </div>
        </div>
      </div>

      {totalDocs > 0 ? (
        <CollectionArchive posts={combinedDocs as CardPostData[]} />
      ) : (
        <div className="container">No results found.</div>
      )}
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `KEMT TUKE Search`,
  }
}
