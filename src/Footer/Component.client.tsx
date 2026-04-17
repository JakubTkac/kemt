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

interface FooterClientProps {
  data: Footer
  locale?: string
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
  // Only trust live-preview data inside an admin iframe. On public pages,
  // @payloadcms/live-preview uses a module-level cache that can be corrupted
  // when multiple useLivePreview instances (Header + Footer) share the cache
  // via unrelated window `message` events — causing data to cross over.
  const [inPreviewFrame, setInPreviewFrame] = useState(false)
  useEffect(() => {
    setInPreviewFrame(typeof window !== 'undefined' && window.self !== window.top)
  }, [])
  const data = inPreviewFrame ? liveData : initialData
  const ui = useUiTranslations()

  const logo = data?.branding?.logo
  const logoMedia = typeof logo === 'object' && logo !== null ? (logo as MediaType) : null

  return (
    <Tooltip.Provider delayDuration={300}>
      <footer id="site-footer" role="contentinfo" className="bg-secondary text-foreground">
        {/* Top Accent Border */}
        <Separator.Root decorative className="h-1 bg-primary" />

        <div className="container mx-auto px-4">
          {/* Top Section - Logo and Social */}
          <div className="py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <Link
              href="/"
              aria-label={data?.branding?.title || ui.homeAriaLabel || 'Home'}
              className="flex items-center gap-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {logoMedia?.url && (
                <div className="flex-shrink-0 relative h-16 w-40">
                  <Media
                    resource={logoMedia}
                    imgClassName="object-contain object-left"
                    fill
                    size="200px"
                  />
                </div>
              )}
              {data?.branding?.title && (
                <span className="hidden md:block text-sm font-medium whitespace-pre-line">
                  {data.branding.title}
                </span>
              )}
            </Link>

            {/* Social Icons */}
            {data?.socialLinks && data.socialLinks.length > 0 && (
              <ul
                role="list"
                aria-label={ui.socialMediaLinksAriaLabel || 'Social media links'}
                className="flex items-center gap-2"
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

          {/* Middle Section - Link Columns */}
          {data?.columns && data.columns.length > 0 && (
            <>
              <div className="py-8">
                <NavigationMenu.Root
                  orientation="vertical"
                  aria-label={ui.siteMenuAriaLabel || 'Site navigation'}
                  className="grid grid-cols-2 md:grid-cols-4 gap-8"
                >
                  {data.columns.map((column, index) => (
                    <div key={index} role="group" aria-labelledby={`footer-col-${index}`}>
                      <h3
                        id={`footer-col-${index}`}
                        className="text-xs font-bold uppercase tracking-wider mb-4"
                      >
                        {column.title}
                      </h3>

                      {column.type === 'links' && column.links && (
                        <NavigationMenu.List className="list-none space-y-2">
                          {column.links.map((link, linkIndex) =>
                            link.url ? (
                              <NavigationMenu.Item key={linkIndex}>
                                <NavigationMenu.Link asChild>
                                  <Link
                                    href={link.url}
                                    className="text-sm hover:underline transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                                  >
                                    {link.label}
                                  </Link>
                                </NavigationMenu.Link>
                              </NavigationMenu.Item>
                            ) : null,
                          )}
                        </NavigationMenu.List>
                      )}

                      {column.type === 'text' && column.content && (
                        <p className="text-sm whitespace-pre-line">{column.content}</p>
                      )}
                    </div>
                  ))}
                </NavigationMenu.Root>
              </div>

              <Separator.Root decorative className="h-0.5 bg-neutral-800" />
            </>
          )}

          {/* Bottom Section - Copyright and Links */}
          <div className="py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">{data?.bottom?.copyright}</p>

            <nav aria-label={ui.legalLinksAriaLabel || 'Legal links'} className="flex flex-wrap gap-4 md:gap-6">
              {data?.bottom?.links?.map((link, index) =>
                link.url ? (
                  <Link
                    key={index}
                    href={link.url}
                    className="text-sm underline hover:no-underline transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                  >
                    {link.label}
                  </Link>
                ) : null,
              )}
              <button
                type="button"
                onClick={reopenCookieConsent}
                className="text-sm underline hover:no-underline transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded cursor-pointer"
              >
                {cookieSettingsLabel}
              </button>
              {privacyPolicyUrl && (
                <Link
                  href={privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline hover:no-underline transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                >
                  {privacyPolicyLabel}
                </Link>
              )}
            </nav>
          </div>
        </div>
      </footer>
    </Tooltip.Provider>
  )
}
