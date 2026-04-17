'use client'

import React, { useState } from 'react'

interface Props {
  token: string
  prompt: string
  buttonLabel: string
  successMessage: string
  submittingLabel: string
  errorLabel: string
}

export const UnsubscribeAllButton: React.FC<Props> = ({
  token,
  prompt,
  buttonLabel,
  successMessage,
  submittingLabel,
  errorLabel,
}) => {
  const [state, setState] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')

  if (state === 'done') {
    return (
      <p className="mt-sp-lg text-block-base text-foreground" aria-live="polite">
        {successMessage}
      </p>
    )
  }

  const handleClick = async () => {
    setState('submitting')
    try {
      const res = await fetch('/api/newsletter/unsubscribe-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      setState(res.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  return (
    <div className="mt-sp-lg border-t border-border pt-sp-md">
      <p className="text-block-sm text-muted-foreground mb-sp-sm">{prompt}</p>
      <button
        type="button"
        onClick={handleClick}
        disabled={state === 'submitting'}
        className="rounded border border-foreground px-4 py-2 text-block-sm font-medium hover:bg-secondary disabled:opacity-50"
      >
        {state === 'submitting' ? submittingLabel : buttonLabel}
      </button>
      {state === 'error' && (
        <p className="mt-sp-sm text-block-sm text-destructive" role="alert">
          {errorLabel}
        </p>
      )}
    </div>
  )
}
