'use client'
import { Button } from '@/components/ui/button'
import { CopyIcon } from '@payloadcms/ui/icons/Copy'
import { useState } from 'react'
import { useUiTranslations } from '@/providers/UiTranslationContext'

export function CopyButton({ code }: { code: string }) {
  const t = useUiTranslations()
  const copyLabel = t.copyLabel || 'Kopírovať'
  const copiedLabel = t.copiedLabel || 'Skopírované!'
  const [copied, setCopied] = useState(false)

  return (
    <div className="flex justify-end align-middle">
      <Button
        className="flex gap-1"
        variant={'secondary'}
        onClick={async () => {
          if (!copied) {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 1000)
          }
        }}
      >
        <p>{copied ? copiedLabel : copyLabel}</p>
        <CopyIcon />
      </Button>
    </div>
  )
}
