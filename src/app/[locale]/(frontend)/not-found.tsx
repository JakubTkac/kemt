'use client'

import React from 'react'

import { useUiTranslations } from '@/providers/UiTranslationContext'

export default function NotFound() {
  const t = useUiTranslations()

  return (
    <div className="flex min-h-[calc(100vh-var(--header-height)-200px)] items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-4 px-4">
        <h1 className="text-center text-[128px] leading-none font-black text-foreground">
          404
        </h1>
        <h2 className="text-center text-4xl leading-tight font-bold text-foreground">
          {t.notFoundTitle || 'Niečo chýba.'}
        </h2>
        <p className="text-center text-lg leading-7 font-light text-muted-foreground">
          {t.notFoundMessage || 'Je nám ľúto, ale túto stránku nemôžeme nájsť. Na domovskej stránke nájdete veľa zaujímavých informácií.'}
        </p>
      </div>
    </div>
  )
}
