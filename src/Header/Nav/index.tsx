// nav/Index.tsx
'use client'
import React from 'react'
import type { Header as HeaderType } from '@/payload-types'
import { NavItem } from './NavItem'
import Link from 'next/link'
import { SearchIcon } from 'lucide-react'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.n || []

  return (
    <nav className="flex gap-3 items-center">
      {navItems.map((navItem, i) => (
        <NavItem key={i} navItem={navItem} />
      ))}
      <Link href="/search">
        <span className="sr-only">Search</span>
        <SearchIcon className="w-5 text-primary" />
      </Link>
    </nav>
  )
}
