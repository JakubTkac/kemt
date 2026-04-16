'use client'

import React, { useCallback, useState } from 'react'
import { useSelection, useLocale } from '@payloadcms/ui'
import { usePathname } from 'next/navigation'

interface Ref {
  sourceCollection: string
  sourceSlug: string
  sourceField: string
  docId: number | string
  docTitle: string
  isGlobal?: boolean
  count?: number
}

const labels = {
  en: {
    button: 'Check References',
    checking: 'Checking...',
    title: 'References Found',
    titleNone: 'No References',
    noSelection: 'Select items first to check their references.',
    noRefs: 'The selected items are not referenced anywhere. Safe to delete.',
    refsFound: (count: number) => `Found ${count} reference${count === 1 ? '' : 's'}:`,
    close: 'Close',
    field: 'Field',
  },
  sk: {
    button: 'Skontrolovať referencie',
    checking: 'Kontrolujem...',
    title: 'Nájdené referencie',
    titleNone: 'Žiadne referencie',
    noSelection: 'Najprv vyberte položky na kontrolu referencií.',
    noRefs: 'Vybrané položky nie sú nikde referencované. Môžete ich bezpečne vymazať.',
    refsFound: (count: number) => `Nájdených ${count} referenci${count === 1 ? 'a' : count < 5 ? 'e' : 'í'}:`,
    close: 'Zavrieť',
    field: 'Pole',
  },
} as const

const CheckReferencesButton: React.FC = () => {
  const { count, getSelectedIds } = useSelection()
  const locale = useLocale()
  const pathname = usePathname()
  const localeCode = typeof locale === 'string' ? locale : locale?.code
  const t = labels[localeCode as keyof typeof labels] || labels.en

  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ refs: Ref[]; checked: boolean } | null>(null)

  // Extract collection slug from admin URL: /admin/collections/{slug}
  const collectionSlug = pathname?.match(/\/admin\/collections\/([^/]+)/)?.[1] || ''

  const handleCheck = useCallback(async () => {
    const ids = getSelectedIds()
    if (!ids.length) {
      setResult({ refs: [], checked: false })
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const res = await fetch('/api/check-references', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collection: collectionSlug, ids }),
      })
      const data = await res.json()
      setResult({ refs: data.refs || [], checked: true })
    } catch {
      setResult({ refs: [], checked: true })
    } finally {
      setLoading(false)
    }
  }, [collectionSlug, getSelectedIds])

  return (
    <>
      <button
        type="button"
        onClick={handleCheck}
        disabled={loading || count === 0}
        className="btn btn--style-secondary btn--size-small"
        style={{ opacity: count === 0 ? 0.5 : 1 }}
      >
        {loading ? t.checking : `${t.button}${count > 0 ? ` (${count})` : ''}`}
      </button>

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
            {!result.checked ? (
              <>
                <h3 style={{ margin: '0 0 1rem', fontSize: '1.125rem' }}>{t.noSelection}</h3>
              </>
            ) : result.refs.length === 0 ? (
              <>
                <h3
                  style={{
                    margin: '0 0 1rem',
                    fontSize: '1.125rem',
                    color: 'var(--theme-success-500)',
                  }}
                >
                  {t.titleNone}
                </h3>
                <p style={{ margin: '0 0 1.5rem', color: 'var(--theme-elevation-600)' }}>
                  {t.noRefs}
                </p>
              </>
            ) : (
              <>
                <h3
                  style={{
                    margin: '0 0 0.5rem',
                    fontSize: '1.125rem',
                    color: 'var(--theme-error-500)',
                  }}
                >
                  {t.title}
                </h3>
                <p
                  style={{
                    margin: '0 0 1rem',
                    fontSize: '0.875rem',
                    color: 'var(--theme-elevation-600)',
                  }}
                >
                  {t.refsFound(result.refs.length)}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                  {result.refs.map((ref, i) => (
                    <a
                      key={i}
                      href={
                        ref.isGlobal
                          ? `/admin/globals/${ref.sourceSlug}`
                          : `/admin/collections/${ref.sourceSlug}/${ref.docId}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.8125rem',
                        color: 'var(--theme-text)',
                        textDecoration: 'none',
                        padding: '0.5rem 0.75rem',
                        background: 'var(--theme-elevation-50)',
                        borderRadius: '4px',
                        border: '1px solid var(--theme-elevation-150)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <span style={{ fontWeight: 500 }}>
                        {ref.docTitle}
                        {ref.count && ref.count > 1 ? (
                          <span
                            style={{
                              marginLeft: '0.5rem',
                              padding: '0.125rem 0.375rem',
                              fontSize: '0.6875rem',
                              fontWeight: 600,
                              color: 'var(--theme-elevation-0)',
                              background: 'var(--theme-elevation-500)',
                              borderRadius: '999px',
                            }}
                          >
                            {ref.count}×
                          </span>
                        ) : null}
                      </span>
                      <span
                        style={{
                          color: 'var(--theme-elevation-500)',
                          fontSize: '0.75rem',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {ref.sourceCollection} › {ref.sourceField.replace(/(\d+)/g, (_, n) => String(Number(n) + 1))}
                      </span>
                    </a>
                  ))}
                </div>
              </>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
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
    </>
  )
}

export default CheckReferencesButton
