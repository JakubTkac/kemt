'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Footer, Media } from '@/payload-types'
import { Facebook, Linkedin, Youtube, Instagram, Rss, Twitter } from 'lucide-react'
import { useLivePreview } from '@payloadcms/live-preview-react'
import * as Separator from '@radix-ui/react-separator'
import * as Tooltip from '@radix-ui/react-tooltip'
import * as NavigationMenu from '@radix-ui/react-navigation-menu'

interface FooterClientProps {
  data: Footer
  locale?: string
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

export const FooterClient: React.FC<FooterClientProps> = ({ data: initialData, locale }) => {
  const { data } = useLivePreview<Footer>({
    initialData,
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
    depth: 2,
    ...(locale ? { locale } : {}),
  })

  const logo = data?.branding?.logo as Media | undefined

  return (
    <Tooltip.Provider delayDuration={300}>
      <footer
        role="contentinfo"
        className="bg-gray-100 text-gray-900 dark:bg-neutral-950 dark:text-gray-100"
      >
        {/* Top Accent Border */}
        <Separator.Root decorative className="h-1 bg-primary" />

        <div className="container mx-auto px-4">
          {/* Top Section - Logo and Social */}
          <div className="py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {logo?.url && (
                <div className="w-16 h-16 relative flex-shrink-0">
                  <Image src={logo.url} alt={logo.alt || ''} fill className="object-contain" />
                </div>
              )}
              {data?.branding?.title && (
                <span className="hidden md:block text-sm font-medium whitespace-pre-line">
                  {data.branding.title}
                </span>
              )}
            </Link>

            {/* Social Icons — squares, not circles */}
            {data?.socialLinks && data.socialLinks.length > 0 && (
              <ul role="list" aria-label="Social media links" className="flex items-center gap-2">
                {data.socialLinks.map((social, index) => {
                  const label = PLATFORM_LABELS[social.platform || ''] || 'Social link'
                  return (
                    <li key={index}>
                      <Tooltip.Root>
                        <Tooltip.Trigger asChild>
                          <a
                            href={social.url || '#'}
                            className="w-10 h-10 bg-gray-900 text-gray-100 dark:bg-gray-100 dark:text-gray-900 rounded flex items-center justify-center hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                          >
                            <SocialIcon platform={social.platform || ''} />
                          </a>
                        </Tooltip.Trigger>
                        <Tooltip.Portal>
                          <Tooltip.Content
                            className="bg-gray-900 text-gray-100 dark:bg-gray-100 dark:text-gray-900 text-xs px-2 py-1 rounded shadow-md"
                            sideOffset={5}
                          >
                            {label}
                            <Tooltip.Arrow className="fill-gray-900 dark:fill-gray-100" />
                          </Tooltip.Content>
                        </Tooltip.Portal>
                      </Tooltip.Root>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <Separator.Root decorative className="h-0.5 bg-neutral-800 dark:bg-neutral-400" />

          {/* Middle Section - Link Columns */}
          {data?.columns && data.columns.length > 0 && (
            <>
              <div className="py-8">
                <NavigationMenu.Root
                  orientation="vertical"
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
                          {column.links.map((link, linkIndex) => (
                            <NavigationMenu.Item key={linkIndex}>
                              <NavigationMenu.Link asChild>
                                <Link
                                  href={link.url || '#'}
                                  className="text-sm hover:underline transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                                >
                                  {link.label}
                                </Link>
                              </NavigationMenu.Link>
                            </NavigationMenu.Item>
                          ))}
                        </NavigationMenu.List>
                      )}

                      {column.type === 'text' && column.content && (
                        <p className="text-sm whitespace-pre-line">{column.content}</p>
                      )}
                    </div>
                  ))}
                </NavigationMenu.Root>
              </div>

              <Separator.Root decorative className="h-0.5 bg-neutral-800 dark:bg-neutral-400" />
            </>
          )}

          {/* Bottom Section - Copyright and Links */}
          <div className="py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">{data?.bottom?.copyright}</p>

            {data?.bottom?.links && data.bottom.links.length > 0 && (
              <nav aria-label="Legal links" className="flex flex-wrap gap-4 md:gap-6">
                {data.bottom.links.map((link, index) => (
                  <Link
                    key={index}
                    href={link.url || '#'}
                    className="text-sm underline hover:no-underline transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>
      </footer>
    </Tooltip.Provider>
  )
}
