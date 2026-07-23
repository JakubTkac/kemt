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
      {navItems.map((navItem, i) => {
        const formattedNavItem = {
          link: navItem.link,
          s: navItem.s
            ? {
                i: Array.isArray(navItem.s.i)
                  ? navItem.s.i.map((item) => ({
                      link: item.link,
                      t: item.t ? { j: Array.isArray(item.t.j) ? item.t.j : [] } : undefined, // ✅ Ensure `t.j` is always an array or undefined
                    }))
                  : [],
              }
            : undefined,
        }

        return <NavItem key={i} navItem={formattedNavItem} />
      })}
      <Link href="/search">
        <span className="sr-only">Search</span>
        <SearchIcon className="w-5 text-primary" />
      </Link>
    </nav>
  )
}
