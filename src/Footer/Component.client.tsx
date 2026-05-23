'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import type { Footer, Media as MediaType } from '@/payload-types'
import { Media } from '@/components/Media'
import { Facebook, Linkedin, Youtube, Instagram, Rss, Twitter } from 'lucide-react'
import { useLivePreview } from '@payloadcms/live-preview-react'
import * as Separator from '@radix-ui/react-separator'
import * as Tooltip from '@radix-ui/react-tooltip'
import * as NavigationMenu from '@radix-ui/react-navigation-menu'
import { reopenCookieConsent } from '@/components/CookieConsent'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { resolveCMSLink } from '@/utilities/resolveCMSLink'
import type { FooterColumnsContent } from './Component'

interface FooterClientProps {
  data: Footer
  locale?: string
  columnsContent?: FooterColumnsContent
  privacyPolicyUrl?: string
  cookieSettingsLabel?: string
  privacyPolicyLabel?: string
}

const PLATFORM_LABELS: Record<string, string> = {
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  instagram: 'Instagram',
  rss: 'RSS Feed',
  twitter: 'X (Twitter)',
}

const SocialIcon = ({ platform }: { platform: string }) => {
  const iconClass = 'w-5 h-5'
  const icons: Record<string, React.ReactNode> = {
    facebook: <Facebook className={iconClass} />,
    linkedin: <Linkedin className={iconClass} />,
    youtube: <Youtube className={iconClass} />,
    instagram: <Instagram className={iconClass} />,
    rss: <Rss className={iconClass} />,
    twitter: <Twitter className={iconClass} />,
  }
  return <>{icons[platform] || null}</>
}

export const FooterClient: React.FC<FooterClientProps> = ({
  data: initialData,
  locale,
  columnsContent,
  privacyPolicyUrl,
  cookieSettingsLabel = 'Nastavenia cookies',
  privacyPolicyLabel = 'Podmienky ochrany súkromia',
}) => {
  const { data: liveData } = useLivePreview<Footer>({
    initialData,
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
    depth: 2,
    ...(locale ? { locale } : {}),
  })
  const [inPreviewFrame, setInPreviewFrame] = useState(false)
  useEffect(() => {
    setInPreviewFrame(typeof window !== 'undefined' && window.self !== window.top)
  }, [])
  const data = inPreviewFrame ? liveData : initialData
  const ui = useUiTranslations()

  const logo = data?.branding?.logo
  const logoMedia = typeof logo === 'object' && logo !== null ? (logo as MediaType) : null
  const logoAspect = logoMedia?.width && logoMedia?.height ? logoMedia.width / logoMedia.height : 1

  return (
    <Tooltip.Provider delayDuration={300}>
      <footer id="site-footer" role="contentinfo" className="bg-secondary text-foreground">
        {/* Top Accent Border */}
        <Separator.Root decorative className="h-footer-accent bg-primary" />

        <div className="px-4 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="container mx-auto !px-0">
            <div className="flex flex-col items-start justify-between gap-4 py-8 md:flex-row">
              <Link
                href="/"
                aria-label={data?.branding?.title || ui.homeAriaLabel || 'Home'}
                className="flex items-start gap-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {logoMedia?.url && (
                  <div
                    className="relative h-footer-logo flex-shrink-0"
                    style={{ aspectRatio: logoAspect }}
                  >
                    <Media
                      resource={logoMedia}
                      imgClassName="object-contain object-left"
                      fill
                      size="96px"
                    />
                  </div>
                )}
                {data?.branding?.title && (
                  <span className="hidden whitespace-pre-line text-footer-body font-medium md:block">
                    {data.branding.title}
                  </span>
                )}
              </Link>

              {data?.socialLinks && data.socialLinks.length > 0 && (
                <ul
                  role="list"
                  aria-label={ui.socialMediaLinksAriaLabel || 'Social media links'}
                  className="flex flex-wrap items-start gap-2"
                >
                  {data.socialLinks.map((social, index) => {
                    const label = PLATFORM_LABELS[social.platform || ''] || 'Social link'
                    if (!social.url) return null
                    return (
                      <li key={index}>
                        <Tooltip.Root>
                          <Tooltip.Trigger asChild>
                            <a
                              href={social.url}
                              className="w-10 h-10 bg-gray-900 text-gray-100 rounded flex items-center justify-center hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={label}
                            >
                              <SocialIcon platform={social.platform || ''} />
                            </a>
                          </Tooltip.Trigger>
                          <Tooltip.Portal>
                            <Tooltip.Content
                              className="bg-gray-900 text-gray-100 text-xs px-2 py-1 rounded shadow-md"
                              sideOffset={5}
                            >
                              {label}
                              <Tooltip.Arrow className="fill-gray-900" />
                            </Tooltip.Content>
                          </Tooltip.Portal>
                        </Tooltip.Root>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <Separator.Root decorative className="h-0.5 bg-neutral-800" />

            {data?.columns && data.columns.length > 0 && (
              <>
                <div className="py-8">
                  <NavigationMenu.Root
                    orientation="vertical"
                    aria-label={ui.siteMenuAriaLabel || 'Site navigation'}
                    className="footer-columns"
                  >
                    {data.columns.map((column, index) => {
                      const headingId = column.title ? `footer-col-${index}` : undefined
                      return (
                        <div
                          key={index}
                          role="group"
                          aria-labelledby={headingId}
                          className="footer-column min-w-0"
                        >
                          {column.title && (
                            <h3
                              id={headingId}
                              className="mb-4 text-footer-heading font-bold uppercase tracking-wider"
                            >
                              {column.title}
                            </h3>
                          )}
                          {column.type === 'links' && (
                            <>
                              {column.links && (
                                <NavigationMenu.List className="list-none space-y-2">
                                  {column.links.map((row, linkIndex) => {
                                    const href = resolveCMSLink(row.link, locale)
                                    if (!href) return null
                                    const newTabProps = row.link?.newTab
                                      ? { target: '_blank', rel: 'noopener noreferrer' }
                                      : {}
                                    return (
                                      <NavigationMenu.Item key={linkIndex}>
                                        <NavigationMenu.Link asChild>
                                          <Link
                                            href={href}
                                            {...newTabProps}
                                            className="rounded text-footer-body transition-all hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                                          >
                                            {row.link?.label}
                                          </Link>
                                        </NavigationMenu.Link>
                                      </NavigationMenu.Item>
                                    )
                                  })}
                                </NavigationMenu.List>
                              )}
                            </>
                          )}

                          {column.type === 'text' && column.sections && (
                            <div className="flex flex-col gap-sp-md">
                              {column.sections.map((section, sectionIdx) => (
                                <div key={section.id ?? sectionIdx} className="footer-section">
                                  {(section.cells ?? []).map((cell, cellIdx) => (
                                    <div key={cell.id ?? cellIdx} className="min-w-0">
                                      {cell.title && (
                                        <h3 className="mb-2 text-footer-heading font-bold uppercase tracking-wider">
                                          {cell.title}
                                        </h3>
                                      )}
                                      {columnsContent?.[index]?.[sectionIdx]?.[cellIdx]}
                                    </div>
                                  ))}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </NavigationMenu.Root>
                </div>

                <Separator.Root decorative className="h-0.5 bg-neutral-800" />
              </>
            )}

            <div className="flex flex-col items-start justify-between gap-4 py-footer-bottom-y md:flex-row md:items-center">
              <p className="text-footer-body text-muted-foreground">{data?.bottom?.copyright}</p>

              <nav
                aria-label={ui.legalLinksAriaLabel || 'Legal links'}
                className="flex flex-wrap gap-4 md:gap-6"
              >
                {data?.bottom?.links?.map((row, index) => {
                  const href = resolveCMSLink(row.link, locale)
                  if (!href) return null
                  const newTabProps = row.link?.newTab
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {}
                  return (
                    <Link
                      key={index}
                      href={href}
                      {...newTabProps}
                      className="rounded text-footer-body underline transition-all hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      {row.link?.label}
                    </Link>
                  )
                })}
                <button
                  type="button"
                  onClick={reopenCookieConsent}
                  className="cursor-pointer rounded text-footer-body underline transition-all hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {cookieSettingsLabel}
                </button>
                {privacyPolicyUrl && (
                  <Link
                    href={privacyPolicyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded text-footer-body underline transition-all hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    {privacyPolicyLabel}
                  </Link>
                )}
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </Tooltip.Provider>
  )
}
