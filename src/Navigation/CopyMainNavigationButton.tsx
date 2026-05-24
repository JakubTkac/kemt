'use client'

import React, { useCallback, useState } from 'react'
import { useLocale } from '@payloadcms/ui'

type ImportItem = {
  index: number
  label: string
  currentLabel?: string | null
  mode: 'append' | 'replace'
}

const labels = {
  en: {
    action: 'Import from main navigation',
    loading: 'Loading...',
    running: 'Copying...',
    confirmTitle: 'Import from main navigation',
    confirmMessage:
      'Select top-level items from main navigation. Selected items replace the same position in side navigation; unselected items stay unchanged.',
    selectAll: 'Select all',
    clear: 'Clear',
    confirm: 'Copy selected',
    cancel: 'Cancel',
    appends: 'appends',
    replaces: (label: string) => `replaces ${label}`,
    success: (count: number) => `Copied ${count} selected items.`,
    empty: 'Main navigation has no items.',
    noSelection: 'Select at least one item.',
    error: 'Copy failed.',
  },
  sk: {
    action: 'Importovat z hlavnej navigacie',
    loading: 'Nacitavam...',
    running: 'Kopirujem...',
    confirmTitle: 'Importovat z hlavnej navigacie',
    confirmMessage:
      'Vyberte hlavne polozky z hlavnej navigacie. Vybrane polozky nahradia rovnaku poziciu v side navigation; nevybrane polozky ostanu bez zmeny.',
    selectAll: 'Vybrat vsetko',
    clear: 'Zrusit vyber',
    confirm: 'Kopirovat vybrane',
    cancel: 'Zrusit',
    appends: 'prida sa',
    replaces: (label: string) => `nahradi ${label}`,
    success: (count: number) => `Skopirovanych ${count} vybranych poloziek.`,
    empty: 'Hlavna navigacia nema ziadne polozky.',
    noSelection: 'Vyberte aspon jednu polozku.',
    error: 'Kopirovanie zlyhalo.',
  },
} as const

const CopyMainNavigationButton: React.FC = () => {
  const locale = useLocale()
  const localeCode = typeof locale === 'string' ? locale : locale?.code
  const t = labels[localeCode as keyof typeof labels] || labels.en

  const [isConfirming, setIsConfirming] = useState(false)
  const [items, setItems] = useState<ImportItem[] | null>(null)
  const [selectedIndices, setSelectedIndices] = useState<number[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const loadItems = useCallback(async () => {
    setIsConfirming(true)
    setItems(null)
    setSelectedIndices([])
    setMessage(null)

    try {
      const response = await fetch(`/api/copy-main-navigation-to-side?locale=${localeCode || 'sk'}`)
      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || t.error)
      }

      setItems(data.items || [])
    } catch (error) {
      setIsConfirming(false)
      setMessage(error instanceof Error ? error.message : t.error)
    }
  }, [localeCode, t])

  const toggleIndex = useCallback((index: number) => {
    setSelectedIndices((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    )
  }, [])

  const copyNavigation = useCallback(async () => {
    if (selectedIndices.length === 0) {
      setMessage(t.noSelection)
      return
    }

    setIsConfirming(false)
    setIsRunning(true)
    setMessage(null)

    try {
      const response = await fetch('/api/copy-main-navigation-to-side', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ indices: selectedIndices }),
      })
      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || t.error)
      }

      setMessage(t.success(data.itemsCount || 0))
      window.setTimeout(() => window.location.reload(), 500)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : t.error)
    } finally {
      setIsRunning(false)
    }
  }, [selectedIndices, t])

  return (
    <>
      <div style={{ marginBottom: '0.75rem' }}>
        <button
          type="button"
          className="btn btn--style-secondary btn--size-medium"
          disabled={isRunning}
          onClick={loadItems}
        >
          {isRunning ? t.running : t.action}
        </button>
        {message && (
          <p style={{ margin: '0.5rem 0 0', color: 'var(--theme-elevation-600)' }}>{message}</p>
        )}
      </div>

      {isConfirming && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
          onClick={() => setIsConfirming(false)}
        >
          <div
            style={{
              width: '90%',
              maxWidth: '620px',
              maxHeight: '80vh',
              overflow: 'auto',
              padding: '2rem',
              border: '1px solid var(--theme-elevation-150)',
              borderRadius: '4px',
              backgroundColor: 'var(--theme-bg)',
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <h3 style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>{t.confirmTitle}</h3>
            <p style={{ margin: '0 0 1.5rem', color: 'var(--theme-elevation-600)' }}>
              {t.confirmMessage}
            </p>
            {items === null ? (
              <p style={{ margin: '0 0 1.5rem', color: 'var(--theme-elevation-600)' }}>
                {t.loading}
              </p>
            ) : items.length === 0 ? (
              <p style={{ margin: '0 0 1.5rem', color: 'var(--theme-elevation-600)' }}>
                {t.empty}
              </p>
            ) : (
              <>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  <button
                    type="button"
                    className="btn btn--style-secondary btn--size-small"
                    onClick={() => setSelectedIndices(items.map((item) => item.index))}
                  >
                    {t.selectAll}
                  </button>
                  <button
                    type="button"
                    className="btn btn--style-secondary btn--size-small"
                    onClick={() => setSelectedIndices([])}
                  >
                    {t.clear}
                  </button>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gap: '0.5rem',
                    marginBottom: '1.5rem',
                  }}
                >
                  {items.map((item) => {
                    const checked = selectedIndices.includes(item.index)
                    return (
                      <label
                        key={item.index}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'auto 1fr',
                          gap: '0.75rem',
                          alignItems: 'start',
                          padding: '0.75rem',
                          border: '1px solid var(--theme-elevation-150)',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleIndex(item.index)}
                        />
                        <span>
                          <strong>
                            {String(item.index + 1).padStart(2, '0')}. {item.label}
                          </strong>
                          <span
                            style={{
                              display: 'block',
                              marginTop: '0.25rem',
                              color: 'var(--theme-elevation-600)',
                              fontSize: '0.875rem',
                            }}
                          >
                            {item.mode === 'replace' && item.currentLabel
                              ? t.replaces(item.currentLabel)
                              : t.appends}
                          </span>
                        </span>
                      </label>
                    )
                  })}
                </div>
              </>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn--style-secondary btn--size-medium"
                onClick={() => setIsConfirming(false)}
              >
                {t.cancel}
              </button>
              <button
                type="button"
                className="btn btn--style-primary btn--size-medium"
                disabled={!items?.length || selectedIndices.length === 0}
                onClick={copyNavigation}
              >
                {t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default CopyMainNavigationButton
