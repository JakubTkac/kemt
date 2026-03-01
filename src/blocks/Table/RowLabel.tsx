'use client'
import { useRowLabel } from '@payloadcms/ui'

export const RowLabel: React.FC = () => {
  const data = useRowLabel<{ cells?: unknown[] }>()

  const index = data.rowNumber !== undefined ? data.rowNumber + 1 : ''
  const cellCount = data?.data?.cells?.length || 0
  const label = `Row ${index} (${cellCount} cell${cellCount !== 1 ? 's' : ''})`

  return <div>{label}</div>
}
