'use client'

import React from 'react'

interface ArticlesPaginationProps {
  currentPage: number
  totalPages: number
  onPageChange?: (page: number) => void
  pageLabel?: string
  navAriaLabel?: string
}

export const ArticlesPagination: React.FC<ArticlesPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  pageLabel = 'Page',
  navAriaLabel = 'Pagination',
}) => {
  if (totalPages <= 1) return null

  const goToPage = (page: number) => {
    if (onPageChange) {
      onPageChange(page)
    }
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav aria-label={navAriaLabel}>
      {/* Scrolls horizontally inside its own container; mobile starts from page 1 (scroll → for more), desktop keeps the right-aligned design when buttons fit. */}
      <div className="flex justify-start overflow-x-auto py-6 md:justify-end">
        <div className="flex gap-1">
          {pages.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => goToPage(page)}
              aria-label={`${pageLabel} ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
              className={`flex h-12 w-12 shrink-0 items-center justify-center text-base font-medium transition-colors ${
                page === currentPage
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-white text-foreground border border-border hover:bg-secondary'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
