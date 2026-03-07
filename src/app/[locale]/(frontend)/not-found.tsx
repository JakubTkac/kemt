'use client'

import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'
import { useUiTranslations } from '@/providers/UiTranslationContext'

export default function NotFound() {
  const t = useUiTranslations()

  return (
    <div className="container py-28">
      <div className="prose max-w-none">
        <h1 style={{ marginBottom: 0 }}>404</h1>
        <p className="mb-4">{t.notFoundMessage || 'Táto stránka sa nenašla.'}</p>
      </div>
      <Button asChild variant="default">
        <Link href="/">{t.notFoundButton || 'Domov'}</Link>
      </Button>
    </div>
  )
}
