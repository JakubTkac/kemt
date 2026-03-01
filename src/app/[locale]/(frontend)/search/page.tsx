import type { Metadata } from 'next/types'

import React from 'react'
import PageClient from './page.client'

export default async function Page() {
  return (
    <div className="pt-24 pb-24">
      <PageClient />
      <div className="container">
        <div className="prose dark:prose-invert max-w-none text-center">
          <h1>Search</h1>
          <p>Use the search button in the header to find content.</p>
        </div>
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Search',
  }
}
