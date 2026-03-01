'use client'

import React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

interface ArticlesPaginationProps {
  currentPage: number
  totalPages: number
}

export const ArticlesPagination: React.FC<ArticlesPaginationProps> = ({
  currentPage,
  totalPages,
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  if (totalPages <= 1) return null

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    if (page <= 1) {
      params.delete('page')
    } else {
      params.set('page', String(page))
    }
    const qs = params.toString()
    router.push(qs ? `?${qs}` : '?', { scroll: true })
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav aria-label="Pagination">
      <div className="flex overflow-x-auto pb-10">
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => goToPage(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            className={`flex-shrink-0 w-12 h-12 flex items-center justify-center text-base font-medium border transition-colors ${
              page === currentPage
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-black border-border hover:bg-gray-50'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </nav>
  )
}
