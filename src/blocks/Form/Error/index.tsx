'use client'

import * as React from 'react'
import { useFormContext } from 'react-hook-form'
import { useUiTranslations } from '@/providers/UiTranslationContext'

export const Error = ({ name }: { name: string }) => {
  const {
    formState: { errors },
  } = useFormContext()
  const t = useUiTranslations()
  return (
    <div className="mt-2 text-red-500 text-sm">
      {(errors[name]?.message as string) || t.formFieldRequired || 'Toto pole je povinné'}
    </div>
  )
}
