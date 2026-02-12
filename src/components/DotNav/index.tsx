'use client'

import React from 'react'

interface DotNavProps {
  total: number
  active: number
  onSelect: (index: number) => void
  /** Label for the nav element (accessibility) */
  ariaLabel?: string
  /**
   * Color variant:
   * - 'default' → active: bg-primary, inactive: bg-foreground (for light backgrounds)
   * - 'inverted' → active: bg-primary-foreground, inactive: bg-primary-foreground/30 (for primary/dark backgrounds)
   */
  variant?: 'default' | 'inverted'
  className?: string
}

export const DotNav: React.FC<DotNavProps> = ({
  total,
  active,
  onSelect,
  ariaLabel = 'Navigation',
  variant = 'default',
  className = '',
}) => {
  if (total <= 1) return null

  const activeClass = variant === 'inverted' ? 'bg-primary-foreground' : 'bg-primary'

  const inactiveClass =
    variant === 'inverted'
      ? 'bg-primary-foreground/30 hover:bg-primary-foreground/50'
      : 'bg-foreground hover:bg-foreground/80'

  return (
    <nav aria-label={ariaLabel} className={`flex items-center gap-2 ${className}`}>
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className={`w-3 h-3 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
            i === active ? activeClass : inactiveClass
          }`}
          aria-label={`Go to item ${i + 1}`}
          aria-current={i === active ? 'true' : undefined}
        />
      ))}
    </nav>
  )
}
