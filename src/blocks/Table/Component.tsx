'use client'

import React, { useMemo, useState } from 'react'
import type { TableBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'
import { rowHoverBgMap } from './colors'

/* ── Color maps ── */

const bgClassMap: Record<string, string> = {
  primary: 'bg-primary text-primary-foreground',
  primaryLight: 'bg-primary/20',
  secondary: 'bg-secondary',
  dark: 'bg-dark text-white',
  lightGray: 'bg-secondary',
  white: 'bg-white',
  red: 'bg-red text-white',
  green: 'bg-green text-white',
  blue: 'bg-blue text-white',
  purple: 'bg-purple text-white',
  pink: 'bg-pink',
  yellow: 'bg-yellow',
  cyan: 'bg-cyan text-white',
  orange: 'bg-orange text-white',
}

const borderColorMap: Record<string, string> = {
  default: 'hsla(var(--border))',
  primary: 'var(--table-border-primary)',
  primaryLight: 'var(--table-border-primary-light)',
  secondary: 'var(--table-border-secondary)',
  dark: 'var(--table-border-dark)',
}

const borderWidthPx: Record<string, string> = {
  thin: '1px',
  medium: '2px',
  thick: '4px',
  extra: '8px',
}

const paddingMap: Record<string, string> = {
  none: 'px-[5px] pt-[3px] pb-0',
  xs: 'px-px-xs py-py-xs',
  sm: 'px-px-sm py-py-sm',
  default: 'px-px-sm py-py-sm',
  md: 'px-px-md py-py-md',
  lg: 'px-px-lg py-py-lg',
  xl: 'px-px-xl py-py-xl',
}

const heightMap: Record<string, string> = {
  auto: '',
  'element-xs': 'h-element-xs',
  'element-sm': 'h-element-sm',
  element: 'h-element',
  'element-md': 'h-element-md',
  'element-lg': 'h-element-lg',
  'element-xl': 'h-element-xl',
}

const verticalAlignMap: Record<string, string> = {
  top: 'align-top',
  middle: 'align-middle',
  bottom: 'align-bottom',
}

const horizontalAlignMap: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

/* ── Border sides helper ── */

interface Sides {
  top?: boolean | null
  bottom?: boolean | null
  left?: boolean | null
  right?: boolean | null
}

function buildSidedBorder(sides: Sides, width: string, color: string): React.CSSProperties {
  const val = `${width} solid ${color}`
  const allOn =
    sides.top !== false && sides.bottom !== false && sides.left !== false && sides.right !== false

  if (allOn) return { border: val }

  const style: React.CSSProperties = {}
  if (sides.top !== false) style.borderTop = val
  if (sides.bottom !== false) style.borderBottom = val
  if (sides.left !== false) style.borderLeft = val
  if (sides.right !== false) style.borderRight = val
  return style
}

/* ── Helpers ── */

function getBgClass(bg?: string | null): string {
  if (!bg || bg === 'none' || bg === 'custom') return ''
  return bgClassMap[bg] || ''
}

function getBgStyle(
  bg?: string | null,
  customColor?: string | null,
): React.CSSProperties | undefined {
  if (bg === 'custom' && customColor) return { backgroundColor: customColor }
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

/* ── Component ── */

type Row = NonNullable<TableBlock['rows']>[number]
type Cell = NonNullable<Row['cells']>[number]

export const TableBlockComponent: React.FC<TableBlock> = ({
  rows,
  headerRow,
  headerBackgroundColor,
  headerCustomBackgroundColor,
  tableBackgroundColor,
  tableCustomBackgroundColor,
  stripedRows,
  enableSorting,
  initialSortField,
  sortDirection,
  tableOutline,
  tableBorderWidth,
  cellBorderWidth,
  tableBorderTop,
  tableBorderBottom,
  tableBorderLeft,
  tableBorderRight,
  cellBorderTop,
  cellBorderBottom,
  cellBorderLeft,
  cellBorderRight,
  cellBorderColor,
  tablePadding,
  tableRowHeight,
  tableVerticalAlign,
  tableHorizontalAlign,
  columnWidths: columnWidthsJson,
}) => {
  const headerData = headerRow && rows?.length ? rows[0] : null
  const bodyData = useMemo(
    () => (headerRow && rows?.length ? rows.slice(1) : rows || []),
    [headerRow, rows],
  )

  const colWidths = useMemo(() => {
    try {
      const parsed: number[] = JSON.parse(columnWidthsJson || '[]')
      if (!Array.isArray(parsed) || parsed.every((w) => w === 0)) return null
      return parsed
    } catch {
      return null
    }
  }, [columnWidthsJson])

  const hasSpanning = useMemo(
    () =>
      bodyData.some((row) =>
        row.cells?.some(
          (cell) =>
            (cell.colSpan != null && cell.colSpan > 1) ||
            (cell.rowSpan != null && cell.rowSpan > 1),
        ),
      ),
    [bodyData],
  )

  const canSort = enableSorting && !hasSpanning && !!headerData

  const [sortCol, setSortCol] = useState<number | null>(
    canSort && initialSortField != null ? initialSortField : null,
  )
  const [sortDesc, setSortDesc] = useState(sortDirection === 'desc')
  const [hoveredRow, setHoveredRow] = useState<string | null>(null)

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

  /* ── Resolved border values (CSS vars for inline styles) ── */
  const hasOutline = tableOutline && tableOutline !== 'none'
  const tableBorderColor = hasOutline ? borderColorMap[tableOutline] || '' : ''
  const tableBorderPx = hasOutline ? borderWidthPx[tableBorderWidth || 'thin'] || '1px' : '0'
  const hasCellBorders = hasOutline && !!cellBorderWidth && cellBorderWidth !== 'none'
  const cellBorderPx = hasCellBorders ? borderWidthPx[cellBorderWidth!] || '1px' : '0'

  const tableSides: Sides = {
    top: tableBorderTop,
    bottom: tableBorderBottom,
    left: tableBorderLeft,
    right: tableBorderRight,
  }
  const tableStyle: React.CSSProperties = hasOutline
    ? buildSidedBorder(tableSides, tableBorderPx, tableBorderColor)
    : {}

  /* Cell border styles */
  const cellColor =
    hasCellBorders && cellBorderColor && cellBorderColor !== 'none'
      ? borderColorMap[cellBorderColor] || tableBorderColor
      : tableBorderColor
  const cellVal = `${cellBorderPx} solid ${cellColor}`
  const cellSides = {
    top: cellBorderTop,
    bottom: cellBorderBottom,
    left: cellBorderLeft,
    right: cellBorderRight,
  }
  const allCellSidesOn =
    cellSides.top !== false &&
    cellSides.bottom !== false &&
    cellSides.left !== false &&
    cellSides.right !== false

  const getCellBorderStyle = (
    isFirstCol: boolean,
    needsTopBorder: boolean,
  ): React.CSSProperties => {
    if (!hasCellBorders) return {}
    // All sides on: anti-doubling pattern (right+bottom per cell, left on first col, top on first row)
    if (allCellSidesOn) {
      return {
        borderRight: cellVal,
        borderBottom: cellVal,
        ...(isFirstCol ? { borderLeft: cellVal } : {}),
        ...(needsTopBorder ? { borderTop: cellVal } : {}),
      }
    }
    // Specific sides: apply exactly those sides to every cell
    const style: React.CSSProperties = {}
    if (cellSides.top !== false) style.borderTop = cellVal
    if (cellSides.bottom !== false) style.borderBottom = cellVal
    if (cellSides.left !== false) style.borderLeft = cellVal
    if (cellSides.right !== false) style.borderRight = cellVal
    return style
  }

  /* ── Header bg ── */
  const headerBg = headerBackgroundColor || 'primary'
  const headerBgClass = getBgClass(headerBg)
  const headerBgStyle = getBgStyle(headerBg, headerCustomBackgroundColor)

  /* ── Render cell ── */
  const renderCell = (
    cell: Cell,
    cellIndex: number,
    row: Row,
    isHeader: boolean,
    isTableHeader?: boolean,
    isFirstBodyRow?: boolean,
    rowHoverBg?: string | null,
  ) => {
    const Tag = isHeader || isTableHeader ? 'th' : 'td'

    // Cell padding: cell > row > table > default (null = inherit from next level)
    const cellPad = cell.cellPadding != null ? cell.cellPadding : null
    const rowPad = row.rowPadding != null ? row.rowPadding : null
    const tablePad = tablePadding != null && tablePadding !== 'default' ? tablePadding : null
    const padClass = paddingMap[cellPad ?? rowPad ?? tablePad ?? 'default'] ?? paddingMap['default']

    // Cell background: cell > row > table (cascade)
    const cellBg = cell.backgroundColor && cell.backgroundColor !== 'none'
    const rowBg = row.rowBackgroundColor && row.rowBackgroundColor !== 'none'
    const tableBg = tableBackgroundColor && tableBackgroundColor !== 'none'
    const effectiveBg = cellBg
      ? cell.backgroundColor
      : rowBg
        ? row.rowBackgroundColor
        : tableBg
          ? tableBackgroundColor
          : 'none'
    const effectiveCustomColor = cellBg
      ? cell.customBackgroundColor
      : rowBg
        ? row.customBackgroundColor
        : tableBg
          ? tableCustomBackgroundColor
          : null

    const vAlign = verticalAlignMap[cell.verticalAlign || tableVerticalAlign || 'middle'] || ''
    const hAlign = horizontalAlignMap[cell.horizontalAlign || tableHorizontalAlign || 'left'] || ''

    // Cell border: right+bottom always, left on first col, top on first row (no header) or header row
    const isFirstCol = cellIndex === 0
    const needsTopBorder = !!isTableHeader || (!headerData && !!isFirstBodyRow)

    // Row outline — applied per-cell because <tr> borders are ignored in CSS table model
    const rowOutlineColor =
      row.rowOutline && row.rowOutline !== 'none' ? borderColorMap[row.rowOutline] || '' : null
    const rowOutlineCellStyle: React.CSSProperties = rowOutlineColor
      ? (() => {
          const sides = {
            top: row.rowBorderTop,
            bottom: row.rowBorderBottom,
            left: row.rowBorderLeft,
            right: row.rowBorderRight,
          }
          const width = borderWidthPx[row.rowBorderWidth || 'medium'] || '2px'
          const val = `${width} solid ${rowOutlineColor}`
          const isLastCol = cellIndex === (row.cells?.length ?? 1) - 1
          const style: React.CSSProperties = {}
          if (sides.top !== false) style.borderTop = val
          if (sides.bottom !== false) style.borderBottom = val
          if (isFirstCol && sides.left !== false) style.borderLeft = val
          if (isLastCol && sides.right !== false) style.borderRight = val
          return style
        })()
      : {}

    // Cell outline
    const cellOutline = cell.cellOutline && cell.cellOutline !== 'none' ? cell.cellOutline : null
    const cellOutlineStyle: React.CSSProperties = cellOutline
      ? {
          ...buildSidedBorder(
            {
              top: cell.cellOutlineBorderTop,
              bottom: cell.cellOutlineBorderBottom,
              left: cell.cellOutlineBorderLeft,
              right: cell.cellOutlineBorderRight,
            },
            borderWidthPx[cell.cellBorderWidth || 'medium'] || '2px',
            borderColorMap[cellOutline] || '',
          ),
          position: 'relative',
          zIndex: 2,
        }
      : {}

    return (
      <Tag
        key={cell.id || cellIndex}
        role={isHeader || isTableHeader ? 'columnheader' : 'cell'}
        scope={isHeader || isTableHeader ? 'col' : undefined}
        colSpan={cell.colSpan && cell.colSpan > 1 ? cell.colSpan : undefined}
        rowSpan={cell.rowSpan && cell.rowSpan > 1 ? cell.rowSpan : undefined}
        aria-sort={
          isTableHeader && canSort
            ? sortCol === cellIndex
              ? sortDesc
                ? 'descending'
                : 'ascending'
              : 'none'
            : undefined
        }
        tabIndex={isTableHeader && canSort ? 0 : undefined}
        onClick={isTableHeader && canSort ? () => handleSort(cellIndex) : undefined}
        onKeyDown={isTableHeader && canSort ? (e) => handleSortKeyDown(e, cellIndex) : undefined}
        style={{
          ...getCellBorderStyle(isFirstCol, needsTopBorder),
          ...rowOutlineCellStyle,
          ...cellOutlineStyle,
          // Hover bg (inline style) beats any Tailwind bg class — only when no cell-specific override
          ...(rowHoverBg && !cellBg
            ? { backgroundColor: rowHoverBg }
            : getBgStyle(effectiveBg, effectiveCustomColor)),
          ...(isTableHeader ? headerBgStyle : undefined),
        }}
        className={cn(
          padClass,
          vAlign,
          hAlign,
          isTableHeader && !cellBg ? headerBgClass : getBgClass(effectiveBg),
          isHeader && 'font-semibold',
          isTableHeader && 'font-semibold',
          isTableHeader && canSort && 'cursor-pointer select-none',
          'transition-colors duration-150',
        )}
      >
        <span
          className={cn(
            'flex items-center w-full [&>*]:flex-1 [&>*]:min-w-0',
            hAlign === 'text-center' && 'justify-center',
            hAlign === 'text-right' && 'justify-end',
          )}
        >
          {cell.content && (
            <RichText data={cell.content} enableGutter={false} enableProse={false} />
          )}
          {isTableHeader && canSort && sortCol === cellIndex && (sortDesc ? ' ▼' : ' ▲')}
        </span>
      </Tag>
    )
  }

  /* ── Render row ── */
  const renderRow = (row: Row, rowIndex: number, isFirstHeaderRow?: boolean) => {
    const isSectionHeader = row.isSectionHeader
    const effectiveHeight =
      row.rowHeight && row.rowHeight !== 'auto' ? row.rowHeight : tableRowHeight || 'auto'
    const rowHeightClass = heightMap[effectiveHeight] || ''

    const rowBgClass =
      row.rowBackgroundColor && row.rowBackgroundColor !== 'none'
        ? getBgClass(row.rowBackgroundColor)
        : ''
    const rowBgStyle = getBgStyle(row.rowBackgroundColor, row.customBackgroundColor)

    const isFirstBodyRow = !isFirstHeaderRow && rowIndex === 0

    const rowKey = row.id || String(rowIndex)
    // Row bg takes priority; fall back to table bg (which also colours every cell via cascade)
    const effectiveHoverColor =
      row.rowBackgroundColor && row.rowBackgroundColor !== 'none'
        ? row.rowBackgroundColor
        : tableBackgroundColor && tableBackgroundColor !== 'none'
          ? tableBackgroundColor
          : null
    const hoverBg =
      !isFirstHeaderRow && effectiveHoverColor ? rowHoverBgMap[effectiveHoverColor] || null : null
    const isHovered = hoverBg ? hoveredRow === rowKey : false

    return (
      <tr
        key={row.id || rowIndex}
        role="row"
        style={{ ...rowBgStyle }}
        onMouseEnter={hoverBg ? () => setHoveredRow(rowKey) : undefined}
        onMouseLeave={hoverBg ? () => setHoveredRow(null) : undefined}
        className={cn(
          'transition-colors',
          !rowBgClass && !isSectionHeader && !isFirstHeaderRow && 'hover:bg-muted/40',
          rowBgClass,
          rowHeightClass,
          stripedRows &&
            !isSectionHeader &&
            !isFirstHeaderRow &&
            !rowBgClass &&
            rowIndex % 2 === 1 &&
            'bg-muted/50 hover:bg-muted/70',
        )}
      >
        {row.cells?.map((cell, cellIndex) =>
          renderCell(
            cell,
            cellIndex,
            row,
            !!isSectionHeader,
            isFirstHeaderRow,
            isFirstBodyRow,
            isHovered ? hoverBg : null,
          ),
        )}
      </tr>
    )
  }

  const colWidthSum = colWidths ? colWidths.reduce((a, b) => a + b, 0) : 0
  const normalizedColWidths = colWidths
    ? colWidthSum > 100
      ? colWidths.map((w) => Math.round((w / colWidthSum) * 100))
      : colWidths
    : null

  return (
    <figure className="container mx-auto px-px-sm">
      <div className="overflow-x-auto">
        <table
          className="w-full border-separate border-spacing-0 text-block-sm"
          style={{
            ...tableStyle,
            ...(normalizedColWidths ? { tableLayout: 'fixed' } : {}),
          }}
          role="table"
        >
          {normalizedColWidths && (
            <colgroup>
              {normalizedColWidths.map((w, i) => {
                const isLast = i === normalizedColWidths.length - 1
                const useAuto = isLast && colWidthSum < 100
                return <col key={i} style={w > 0 && !useAuto ? { width: `${w}%` } : undefined} />
              })}
            </colgroup>
          )}
          {headerData && <thead role="rowgroup">{renderRow(headerData, -1, true)}</thead>}
          <tbody role="rowgroup">
            {sortedBody.map((row, rowIndex) => renderRow(row, rowIndex))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}
