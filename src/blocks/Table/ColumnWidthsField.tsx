'use client'

import React, { useMemo, useCallback } from 'react'
import { useField, useFormFields } from '@payloadcms/ui'

export const ColumnWidthsField: React.FC<{ path?: string }> = ({ path = 'columnWidths' }) => {
  // Derive base path (e.g. "layout.3") so we look at the right rows
  const basePath = path.replace(/\.?columnWidths$/, '')
  const rowsBase = basePath ? `${basePath}.rows.` : 'rows.'

  const cellCount = useFormFields(([fields]) => {
    // Sum colSpans per row (a cell with colSpan=3 = 3 columns), take the max
    const escapedBase = rowsBase.replace(/\./g, '\\.')
    const colSpanPattern = new RegExp(`^${escapedBase}(\\d+)\\.cells\\.(\\d+)\\.colSpan$`)

    // Collect colSpan values: rowIdx -> cellIdx -> colSpan
    const rowCells: Record<number, Record<number, number>> = {}
    Object.entries(fields).forEach(([key, state]) => {
      const m = key.match(colSpanPattern)
      if (m) {
        const rowIdx = parseInt(m[1])
        const cellIdx = parseInt(m[2])
        if (!rowCells[rowIdx]) rowCells[rowIdx] = {}
        rowCells[rowIdx][cellIdx] = Math.max(1, Number(state.value) || 1)
      }
    })

    // Also register rows/cells that exist but haven't set colSpan (default = 1)
    const cellExistPattern = new RegExp(`^${escapedBase}(\\d+)\\.cells\\.(\\d+)\\.`)
    Object.keys(fields).forEach((key) => {
      const m = key.match(cellExistPattern)
      if (m) {
        const rowIdx = parseInt(m[1])
        const cellIdx = parseInt(m[2])
        if (!rowCells[rowIdx]) rowCells[rowIdx] = {}
        if (rowCells[rowIdx][cellIdx] === undefined) rowCells[rowIdx][cellIdx] = 1
      }
    })

    // Sum colSpans per row, return the max
    const rowTotals = Object.values(rowCells).map((cells) =>
      Object.values(cells).reduce((sum, span) => sum + span, 0),
    )
    return Math.max(0, ...rowTotals)
  })

  const { value, setValue } = useField<string>({ path })

  const widths = useMemo((): number[] => {
    try {
      const parsed = JSON.parse(value || '[]')
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }, [value])

  const handleChange = useCallback(
    (index: number, newVal: number) => {
      const updated = Array.from({ length: cellCount }, (_, i) => widths[i] || 0)
      updated[index] = Math.min(100, Math.max(0, newVal || 0))
      setValue(JSON.stringify(updated))
    },
    [cellCount, widths, setValue],
  )

  const total = widths.slice(0, cellCount).reduce((a, b) => a + b, 0)

  if (cellCount === 0) {
    return (
      <p style={{ color: 'var(--theme-elevation-500)', fontSize: '12px', margin: '0' }}>
        Add rows with cells first to configure column widths.
      </p>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {Array.from({ length: cellCount }, (_, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label
              style={{ fontSize: '11px', color: 'var(--theme-elevation-500)', whiteSpace: 'nowrap' }}
            >
              Col {i + 1} (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={widths[i] || 0}
              onChange={(e) => handleChange(i, parseInt(e.target.value))}
              style={{
                background: 'var(--theme-input-bg, #1a1a1a)',
                border: '1px solid var(--theme-elevation-150)',
                borderRadius: '4px',
                color: 'var(--theme-text)',
                padding: '6px 8px',
                width: '72px',
                fontSize: '13px',
              }}
            />
          </div>
        ))}
      </div>
      {total > 0 && (
        <p
          style={{
            fontSize: '12px',
            margin: '0',
            color:
              total > 100
                ? 'var(--theme-warning-500, #f59e0b)'
                : 'var(--theme-elevation-500)',
          }}
        >
          {total > 100
            ? `⚠ Total ${total}% — exceeds 100%, will be scaled proportionally.`
            : total < 100
              ? `Total: ${total}% — last column fills remaining ${100 - total}%.`
              : `Total: ${total}% ✓`}
        </p>
      )}
    </div>
  )
}
