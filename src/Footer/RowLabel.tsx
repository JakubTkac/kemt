// RowLabel.tsx
'use client'
import { Header } from '@/payload-types'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

export const RowLabel: React.FC<RowLabelProps> = () => {
  // Update the type here: use Header['n'] rather than Header['navItems']
  const data = useRowLabel<NonNullable<Header['n']>[number]>()

  const label = data?.data?.link?.label
    ? `Nav item ${data.rowNumber !== undefined ? data.rowNumber + 1 : ''}: ${data.data.link.label}`
    : 'Row'

  return <div>{label}</div>
}
