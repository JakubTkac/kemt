'use client'

import React, { useCallback, useState } from 'react'
import { useLocale } from '@payloadcms/ui'

const labels = {
  en: {
    pages: 'Scrape Pages from WP',
    nav: 'Scrape Navigation',
    running: 'Scraping...',
    confirmPages: 'Scrape pages from WordPress?',
    confirmPagesMsg:
      'This will fetch ~21 pages from kps.fei.tuke.sk (about, links, education, labs), download images, and create pages. Existing pages (by slug) will be skipped.',
    confirmNav: 'Scrape navigation structure?',
    confirmNavMsg:
      'This will rebuild the main navigation global from the WordPress menu structure. Existing navigation items will be overwritten.',
    confirm: 'Yes, proceed',
    cancel: 'Cancel',
    close: 'Close',
    log: 'Log',
    error: 'An error occurred.',
    pagesSuccess: (created: number, skipped: number) =>
      `Done! Created: ${created}, Skipped: ${skipped}`,
    navSuccess: (count: number) => `Done! ${count} navigation items created.`,
  },
  sk: {
    pages: 'Načítať stránky z WP',
    nav: 'Načítať navigáciu',
    running: 'Načítavam...',
    confirmPages: 'Načítať stránky z WordPressu?',
    confirmPagesMsg:
      'Táto akcia načíta ~21 stránok z kps.fei.tuke.sk (o nás, odkazy, vzdelávanie, laboratóriá), stiahne obrázky a vytvorí stránky. Existujúce stránky (podľa slug) budú preskočené.',
    confirmNav: 'Načítať navigačnú štruktúru?',
    confirmNavMsg:
      'Táto akcia prestaví hlavnú navigáciu podľa štruktúry menu z WordPressu. Existujúce položky navigácie budú prepísané.',
    confirm: 'Áno, pokračovať',
    cancel: 'Zrušiť',
    close: 'Zavrieť',
    log: 'Log',
    error: 'Nastala chyba.',
    pagesSuccess: (created: number, skipped: number) =>
      `Hotovo! Vytvorených: ${created}, Preskočených: ${skipped}`,
    navSuccess: (count: number) => `Hotovo! ${count} položiek navigácie vytvorených.`,
  },
} as const

function ScrapeModal({
  title,
  message,
  onConfirm,
  onCancel,
  t,
}: {
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
  t: (typeof labels)[keyof typeof labels]
}) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
      }}
      onClick={onCancel}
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
        <h3 style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>{title}</h3>
        <p style={{ margin: '0 0 1.5rem', color: 'var(--theme-elevation-600)' }}>{message}</p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="btn btn--style-secondary btn--size-medium"
            onClick={onCancel}
          >
            {t.cancel}
          </button>
          <button
            type="button"
            className="btn btn--style-primary btn--size-medium"
            onClick={onConfirm}
          >
            {t.confirm}
          </button>
        </div>
      </div>
    </div>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ResultModal({
  result,
  onClose,
  t,
}: {
  result: any
  onClose: () => void
  t: (typeof labels)[keyof typeof labels]
}) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
      }}
      onClick={onClose}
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
          {result.success ? result.message : result.error || t.error}
        </h3>
        {result.log?.length > 0 && (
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
            onClick={onClose}
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  )
}

const ScrapePagesButtons: React.FC = () => {
  const locale = useLocale()
  const localeCode = typeof locale === 'string' ? locale : locale?.code
  const t = labels[localeCode as keyof typeof labels] || labels.en

  const [confirm, setConfirm] = useState<'pages' | 'nav' | null>(null)
  const [running, setRunning] = useState<string | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [result, setResult] = useState<any>(null)

  const scrape = useCallback(
    async (endpoint: string, successFn: (data: Record<string, number>) => string) => {
      setConfirm(null)
      setRunning(endpoint)
      setResult(null)
      try {
        const res = await fetch(`/api/${endpoint}`, { method: 'POST' })
        const data = await res.json()
        setResult({ ...data, message: data.success ? successFn(data) : undefined })
      } catch {
        setResult({ success: false })
      } finally {
        setRunning(null)
      }
    },
    [],
  )

  return (
    <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <button
        type="button"
        onClick={() => setConfirm('pages')}
        disabled={running !== null}
        className="btn btn--style-primary btn--size-medium"
      >
        {running === 'scrape-pages' ? t.running : t.pages}
      </button>
      <button
        type="button"
        onClick={() => setConfirm('nav')}
        disabled={running !== null}
        className="btn btn--style-primary btn--size-medium"
      >
        {running === 'scrape-navigation' ? t.running : t.nav}
      </button>

      {confirm === 'pages' && (
        <ScrapeModal
          title={t.confirmPages}
          message={t.confirmPagesMsg}
          onConfirm={() =>
            scrape('scrape-pages', (d) => t.pagesSuccess(d.created || 0, d.skipped || 0))
          }
          onCancel={() => setConfirm(null)}
          t={t}
        />
      )}
      {confirm === 'nav' && (
        <ScrapeModal
          title={t.confirmNav}
          message={t.confirmNavMsg}
          onConfirm={() => scrape('scrape-navigation', (d) => t.navSuccess(d.itemsCount || 0))}
          onCancel={() => setConfirm(null)}
          t={t}
        />
      )}
      {result && <ResultModal result={result} onClose={() => setResult(null)} t={t} />}
    </div>
  )
}

export default ScrapePagesButtons
