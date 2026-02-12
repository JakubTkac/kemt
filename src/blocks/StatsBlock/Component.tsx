import React from 'react'
import type { StatsBlock as StatsBlockType } from '@/payload-types'
import { StatsBlockClient } from './Component.client'

export const StatsBlock: React.FC<StatsBlockType> = (props) => {
  return <StatsBlockClient block={props} />
}
