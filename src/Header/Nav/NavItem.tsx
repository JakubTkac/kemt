import React, { useState } from 'react'
import { CMSLink } from '@/components/Link'
import { ChevronDown } from 'lucide-react'

interface NavItemProps {
  navItem: {
    link: any
    s?: { i: Array<{ link: any; t?: { j: Array<{ link: any }> } }> }
  }
}

export const NavItem: React.FC<NavItemProps> = ({ navItem }) => {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex items-center gap-1 cursor-pointer">
        <CMSLink {...navItem.link} appearance="link" />
        {navItem.s?.i && (
          <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
        )}
      </div>

      {navItem.s?.i && navItem.s.i.length > 0 && (
        <div
          className={`absolute left-0 top-full mt-2 bg-white dark:bg-gray-900 shadow-xl rounded-lg py-2 w-48 transition-opacity duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        >
          {navItem.s.i.map((child, index) => (
            <NavSubItem key={index} navItem={child} />
          ))}
        </div>
      )}
    </div>
  )
}

interface NavSubItemProps {
  navItem: {
    link: any
    t?: { j: Array<{ link: any }> }
  }
}

const NavSubItem: React.FC<NavSubItemProps> = ({ navItem }) => {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <CMSLink
        {...navItem.link}
        appearance="link"
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
      />

      {navItem.t?.j && navItem.t.j.length > 0 && (
        <div
          className={`absolute left-full top-0 ml-2 bg-white dark:bg-gray-900 shadow-xl rounded-lg py-2 w-48 transition-opacity duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        >
          {navItem.t.j.map((child, index) => (
            <CMSLink
              key={index}
              {...child.link}
              appearance="link"
              className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            />
          ))}
        </div>
      )}
    </div>
  )
}
