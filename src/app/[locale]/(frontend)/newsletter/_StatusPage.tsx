import React from 'react'
import Link from 'next/link'

interface StatusPageProps {
  locale: string
  title: string
  body: string
  backHref: string
  backLabel: string
}

export const NewsletterStatusPage: React.FC<StatusPageProps> = ({
  title,
  body,
  backHref,
  backLabel,
}) => (
  <main className="container mx-auto px-px-sm py-sp-xl">
    <div className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-sp-lg text-center">
      <h1 className="text-block-2xl md:text-block-3xl font-bold text-foreground mb-sp-sm">
        {title}
      </h1>
      <p className="text-block-base text-foreground mb-sp-lg">{body}</p>
      <Link
        href={backHref}
        className="inline-block rounded bg-primary px-4 py-2 text-block-sm font-semibold text-primary-foreground hover:opacity-90"
      >
        {backLabel}
      </Link>
    </div>
  </main>
)
