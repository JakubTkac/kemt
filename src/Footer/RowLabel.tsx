'use client'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

export const RowLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<{ label?: string; title?: string; platform?: string }>()

  const label = data?.data?.label || data?.data?.title || data?.data?.platform || 'Row'
  const rowNum = data.rowNumber !== undefined ? data.rowNumber + 1 : ''

  return <div>{`${rowNum}. ${label}`}</div>
}
