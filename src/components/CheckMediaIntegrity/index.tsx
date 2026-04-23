'use client'

import React, { useCallback, useState } from 'react'
import { useLocale } from '@payloadcms/ui'

interface BrokenRef {
  collection: string
  docId: number
  docTitle: string
  field: string
  missingMediaIds: number[]
}

const labels = {
  en: {
    button: 'Check Media Integrity',
    checking: 'Scanning...',
    title: 'Broken Media References',
    titleNone: 'All Clear',
    noRefs: 'No broken media references found. All media links are valid.',
    refsFound: (count: number) => `Found ${count} broken reference${count === 1 ? '' : 's'}:`,
    close: 'Close',
    missingIds: 'Missing media IDs',
  },
  sk: {
    button: 'Skontrolovať integritu médií',
    checking: 'Skenujem...',
    title: 'Poškodené referencie médií',
    titleNone: 'Všetko v poriadku',
    noRefs: 'Nenašli sa žiadne poškodené referencie na médiá. Všetky odkazy sú platné.',
    refsFound: (count: number) =>
      `Nájdených ${count} poškoden${count === 1 ? 'á' : count < 5 ? 'é' : 'ých'} referenci${count === 1 ? 'a' : count < 5 ? 'e' : 'í'}:`,
    close: 'Zavrieť',
    missingIds: 'Chýbajúce ID médií',
  },
} as const

const CheckMediaIntegrityButton: React.FC = () => {
  const locale = useLocale()
  const localeCode = typeof locale === 'string' ? locale : locale?.code
  const t = labels[localeCode as keyof typeof labels] || labels.en

  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<BrokenRef[] | null>(null)

  const handleCheck = useCallback(async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/check-media-integrity', { method: 'POST' })
      const data = await res.json()
      setResult(data.broken || [])
    } catch {
      setResult([])
    } finally {
      setLoading(false)
    }
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={handleCheck}
        disabled={loading}
        className="btn btn--style-secondary btn--size-small"
      >
        {loading ? t.checking : t.button}
      </button>

      {result !== null && (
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
              maxWidth: '700px',
              width: '90%',
              maxHeight: '80vh',
              overflow: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {result.length === 0 ? (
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
                  {t.refsFound(result.length)}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                  {result.map((ref, i) => (
                    <a
                      key={i}
                      href={`/admin/collections/${ref.collection}/${ref.docId}`}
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
                      <span>
                        <span style={{ fontWeight: 500 }}>{ref.docTitle}</span>
                        <span
                          style={{
                            marginLeft: '0.5rem',
                            fontSize: '0.75rem',
                            color: 'var(--theme-elevation-500)',
                          }}
                        >
                          {ref.field}
                        </span>
                      </span>
                      <span
                        style={{
                          padding: '0.125rem 0.375rem',
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          color: 'var(--theme-error-500)',
                          background: 'var(--theme-error-100)',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t.missingIds}: {ref.missingMediaIds.join(', ')}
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

export default CheckMediaIntegrityButton
