'use client'

import React, { useCallback, useState } from 'react'
import { useLocale } from '@payloadcms/ui'

const labels = {
  en: {
    button: 'Scrape Contacts from KPS Website',
    buttonRunning: 'Scraping...',
    confirmTitle: 'Scrape contacts from KPS website?',
    confirmMessage:
      'This will fetch all contact data from kps.fei.tuke.sk, create/update contacts and categories. Existing data will be preserved.',
    confirm: 'Yes, scrape contacts',
    cancel: 'Cancel',
    success: (created: number, updated: number) =>
      `Done! Created: ${created}, Updated: ${updated}`,
    error: 'An error occurred while scraping contacts.',
    close: 'Close',
    log: 'Log',
  },
  sk: {
    button: 'Načítať kontakty z webu KPS',
    buttonRunning: 'Načítavam...',
    confirmTitle: 'Načítať kontakty z webu KPS?',
    confirmMessage:
      'Táto akcia načíta všetky kontaktné údaje z kps.fei.tuke.sk, vytvorí/aktualizuje kontakty a kategórie. Existujúce údaje budú zachované.',
    confirm: 'Áno, načítať kontakty',
    cancel: 'Zrušiť',
    success: (created: number, updated: number) =>
      `Hotovo! Vytvorených: ${created}, Aktualizovaných: ${updated}`,
    error: 'Pri načítavaní kontaktov nastala chyba.',
    close: 'Zavrieť',
    log: 'Log',
  },
} as const

const ScrapeContactsButton: React.FC = () => {
  const locale = useLocale()
  const localeCode = typeof locale === 'string' ? locale : locale?.code
  const t = labels[localeCode as keyof typeof labels] || labels.en

  const [showConfirm, setShowConfirm] = useState(false)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<{
    success: boolean
    processed?: number
    created?: number
    updated?: number
    errors?: number
    error?: string
    log?: string[]
  } | null>(null)

  const handleScrape = useCallback(async () => {
    setShowConfirm(false)
    setRunning(true)
    setResult(null)

    try {
      const res = await fetch('/api/scrape-contacts', { method: 'POST' })
      const data = await res.json()
      setResult(data)
    } catch {
      setResult({ success: false })
    } finally {
      setRunning(false)
    }
  }, [])

  return (
    <div style={{ marginBottom: '1rem' }}>
      <button
        type="button"
        onClick={() => setShowConfirm(true)}
        disabled={running}
        className="btn btn--style-primary btn--size-medium"
      >
        {running ? t.buttonRunning : t.button}
      </button>

      {showConfirm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
          }}
          onClick={() => setShowConfirm(false)}
        >
          <div
            style={{
              backgroundColor: 'var(--theme-bg)',
              border: '1px solid var(--theme-elevation-150)',
              borderRadius: '4px',
              padding: '2rem',
              maxWidth: '480px',
              width: '90%',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>{t.confirmTitle}</h3>
            <p style={{ margin: '0 0 1.5rem', color: 'var(--theme-elevation-600)' }}>
              {t.confirmMessage}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn--style-secondary btn--size-medium"
                onClick={() => setShowConfirm(false)}
              >
                {t.cancel}
              </button>
              <button
                type="button"
                className="btn btn--style-primary btn--size-medium"
                onClick={handleScrape}
              >
                {t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      {result && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
          }}
          onClick={() => setResult(null)}
        >
          <div
            style={{
              backgroundColor: 'var(--theme-bg)',
              border: '1px solid var(--theme-elevation-150)',
              borderRadius: '4px',
              padding: '2rem',
              maxWidth: '600px',
              width: '90%',
              maxHeight: '80vh',
              overflow: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                margin: '0 0 1rem',
                fontSize: '1.25rem',
                color: result.success ? 'var(--theme-success-500)' : 'var(--theme-error-500)',
              }}
            >
              {result.success
                ? t.success(result.created || 0, result.updated || 0)
                : result.error || t.error}
            </h3>
            {result.errors !== undefined && result.errors > 0 && (
              <p style={{ color: 'var(--theme-error-500)', margin: '0 0 1rem' }}>
                Errors: {result.errors}
              </p>
            )}
            {result.log && result.log.length > 0 && (
              <details style={{ marginBottom: '1rem' }}>
                <summary style={{ cursor: 'pointer', marginBottom: '0.5rem' }}>{t.log}</summary>
                <pre
                  style={{
                    fontSize: '0.75rem',
                    maxHeight: '300px',
                    overflow: 'auto',
                    backgroundColor: 'var(--theme-elevation-50)',
                    padding: '0.75rem',
                    borderRadius: '4px',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {result.log.join('\n')}
                </pre>
              </details>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn--style-primary btn--size-medium"
                onClick={() => setResult(null)}
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ScrapeContactsButton
