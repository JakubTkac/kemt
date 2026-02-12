import React from 'react'
import type { QuickLinksBlock as QuickLinksBlockType } from '@/payload-types'
import { QuickLinksClient } from './Component.client'

export const QuickLinksBlock: React.FC<QuickLinksBlockType> = (props) => {
  return <QuickLinksClient block={props} />
}
