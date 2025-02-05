import React from 'react'
import { cn } from '@/utilities/ui'
import Link from 'next/link'

export type SearchResult = {
  id: string
  slug: string
  meta: {
    title: string
    description: string
    image?: any
  }
  collection?: string
  title: string
}

type Props = {
  results: SearchResult[]
}

const Search: React.FC<Props> = ({ results }) => {
  return (
    <div className={cn('container mx-auto py-8')}>
      {results.length > 0 ? (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((result) => {
            const url =
              result.collection === 'pages'
                ? `/${result.slug}`
                : `/${result.collection || 'posts'}/${result.slug}`

            return (
              <li key={result.id} className="border p-4 rounded hover:shadow-lg">
                <Link href={url}>
                  <h2 className="text-xl font-bold">{result.meta.title || result.title}</h2>
                  {result.meta.image && (
                    <img
                      src={result.meta.image.thumbnailURL || result.meta.image.url}
                      alt={result.meta.image.alt || result.title}
                    />
                  )}
                  <p className="text-gray-600">{result.meta.description}</p>
                </Link>
              </li>
            )
          })}
        </ul>
      ) : (
        <p>No results found.</p>
      )}
    </div>
  )
}

export default Search
