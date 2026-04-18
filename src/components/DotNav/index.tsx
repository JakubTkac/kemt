'use client'

import React from 'react'
import { useUiTranslations } from '@/providers/UiTranslationContext'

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
  ariaLabel,
  variant = 'default',
  className = '',
}) => {
  const t = useUiTranslations()
  if (total <= 1) return null

  const activeClass = variant === 'inverted' ? 'bg-primary-foreground' : 'bg-primary'

  const inactiveClass =
    variant === 'inverted'
      ? 'bg-primary-foreground/30 hover:bg-primary-foreground/50'
      : 'bg-foreground hover:bg-foreground/80'

  const goToPrefix = t.goToItemAriaLabel || 'Go to item'

  return (
    <nav
      aria-label={ariaLabel || t.slideNavigationAriaLabel || 'Navigation'}
      className={`flex items-center overflow-x-auto ${className}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className="relative flex min-h-[24px] min-w-[24px] shrink-0 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label={`${goToPrefix} ${i + 1}`}
          aria-current={i === active ? 'step' : undefined}
        >
          <span
            className={`block w-3 h-3 rounded-sm transition-colors ${
              i === active ? activeClass : inactiveClass
            }`}
          />
        </button>
      ))}
    </nav>
  )
}
