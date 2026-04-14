'use client'

import React, { useMemo, useState } from 'react'
import type { TableBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

const bgClasses: Record<string, string> = {
  gold: 'bg-primary text-primary-foreground',
  lightGold: 'bg-primary/20',
  lightGray: 'bg-secondary',
  white: 'bg-white',
}

function getCellBgClass(bg?: string | null): string {
  if (!bg || bg === 'none' || bg === 'custom') return ''
  return bgClasses[bg] || ''
}

function getCellBgStyle(bg?: string | null, customColor?: string | null): React.CSSProperties | undefined {
  if (bg === 'custom' && customColor) {
    return { backgroundColor: customColor }
  }
  return undefined
}

function extractPlainText(richText: unknown): string {
  if (!richText || typeof richText !== 'object') return ''
  const root = (richText as { root?: { children?: unknown[] } }).root
  if (!root?.children) return ''
  const texts: string[] = []
  const walk = (nodes: unknown[]) => {
    for (const node of nodes) {
      if (typeof node !== 'object' || node === null) continue
      const n = node as { text?: string; children?: unknown[] }
      if (typeof n.text === 'string') texts.push(n.text)
      if (n.children) walk(n.children)
    }
  }
  walk(root.children)
  return texts.join(' ')
}

export const TableBlockComponent: React.FC<TableBlock> = ({
  rows,
  headerRow,
  stripedRows,
  enableSorting,
  initialSortField,
  sortDirection,
}) => {
  const headerData = headerRow && rows?.length ? rows[0] : null
  const bodyData = useMemo(
    () => (headerRow && rows?.length ? rows.slice(1) : (rows || [])),
    [headerRow, rows],
  )

  const hasSpanning = useMemo(() => {
    return bodyData.some((row) =>
      row.cells?.some(
        (cell) =>
          (cell.colSpan != null && cell.colSpan > 1) ||
          (cell.rowSpan != null && cell.rowSpan > 1),
      ),
    )
  }, [bodyData])

  const canSort = enableSorting && !hasSpanning && !!headerData

  const [sortCol, setSortCol] = useState<number | null>(
    canSort && initialSortField != null ? initialSortField : null,
  )
  const [sortDesc, setSortDesc] = useState(sortDirection === 'desc')

  const sortedBody = useMemo(() => {
    if (!canSort || sortCol === null) return bodyData
    return [...bodyData].sort((a, b) => {
      const textA = extractPlainText(a.cells?.[sortCol]?.content).toLowerCase()
      const textB = extractPlainText(b.cells?.[sortCol]?.content).toLowerCase()
      const cmp = textA.localeCompare(textB)
      return sortDesc ? -cmp : cmp
    })
  }, [bodyData, canSort, sortCol, sortDesc])

  if (!rows || rows.length === 0) return null

  const handleSort = (colIndex: number) => {
    if (!canSort) return
    if (sortCol === colIndex) {
      setSortDesc((prev) => !prev)
    } else {
      setSortCol(colIndex)
      setSortDesc(false)
    }
  }

  const handleSortKeyDown = (e: React.KeyboardEvent, colIndex: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleSort(colIndex)
    }
  }

  return (
    <div className="container mx-auto px-px-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-border text-block-sm" role="table">
          {headerData && (
            <thead role="rowgroup">
              <tr role="row" className="bg-primary text-primary-foreground">
                {headerData.cells?.map((cell, cellIndex) => {
                  const sorted = canSort && sortCol === cellIndex
                  return (
                    <th
                      key={cell.id || cellIndex}
                      role="columnheader"
                      scope="col"
                      colSpan={cell.colSpan && cell.colSpan > 1 ? cell.colSpan : undefined}
                      rowSpan={cell.rowSpan && cell.rowSpan > 1 ? cell.rowSpan : undefined}
                      aria-sort={
                        canSort
                          ? sorted
                            ? sortDesc
                              ? 'descending'
                              : 'ascending'
                            : 'none'
                          : undefined
                      }
                      tabIndex={canSort ? 0 : undefined}
                      onClick={canSort ? () => handleSort(cellIndex) : undefined}
                      onKeyDown={canSort ? (e) => handleSortKeyDown(e, cellIndex) : undefined}
                      style={getCellBgStyle(cell.backgroundColor, cell.customBackgroundColor)}
                      className={cn(
                        'border border-border px-px-sm py-py-sm text-left font-semibold',
                        getCellBgClass(cell.backgroundColor),
                        canSort && 'cursor-pointer select-none',
                      )}
                    >
                      <span className="flex items-center gap-1">
                        {cell.content && (
                          <RichText data={cell.content} enableGutter={false} enableProse={false} />
                        )}
                        {canSort && sorted && (sortDesc ? ' ▼' : ' ▲')}
                      </span>
                    </th>
                  )
                })}
              </tr>
            </thead>
          )}
          <tbody role="rowgroup">
            {sortedBody.map((row, rowIndex) => (
              <tr
                key={row.id || rowIndex}
                role="row"
                className={cn(
                  'transition-colors hover:bg-muted/40',
                  stripedRows && rowIndex % 2 === 1 && 'bg-muted/50 hover:bg-muted/70',
                )}
              >
                {row.cells?.map((cell, cellIndex) => (
                  <td
                    key={cell.id || cellIndex}
                    role="cell"
                    colSpan={cell.colSpan && cell.colSpan > 1 ? cell.colSpan : undefined}
                    rowSpan={cell.rowSpan && cell.rowSpan > 1 ? cell.rowSpan : undefined}
                    style={getCellBgStyle(cell.backgroundColor, cell.customBackgroundColor)}
                    className={cn(
                      'border border-border px-px-sm py-py-sm',
                      getCellBgClass(cell.backgroundColor),
                    )}
                  >
                    {cell.content && (
                      <RichText data={cell.content} enableGutter={false} enableProse={false} />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
