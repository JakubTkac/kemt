'use client'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

export const RowLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<{ mediaType?: string }>()

  const index = data.rowNumber !== undefined ? data.rowNumber + 1 : ''
  const type = data?.data?.mediaType || 'image'
  const label = `Slide ${index} (${type})`

  return <div>{label}</div>
}
