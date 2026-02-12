import React from 'react'
import type { HeroBlock } from '@/payload-types'
import { HeroClient } from './Component.client'

export const Hero: React.FC<HeroBlock> = (props) => {
  return <HeroClient block={props} />
}
