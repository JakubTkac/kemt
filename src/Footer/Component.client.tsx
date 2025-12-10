'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Footer, Media } from '@/payload-types'
import { Facebook, Linkedin, Youtube, Instagram, Rss, Twitter } from 'lucide-react'
import { useLivePreview } from '@payloadcms/live-preview-react'

interface FooterClientProps {
  data: Footer
}

const SocialIcon = ({ platform }: { platform: string }) => {
  const iconClass = 'w-5 h-5'
  switch (platform) {
    case 'facebook':
      return <Facebook className={iconClass} />
    case 'linkedin':
      return <Linkedin className={iconClass} />
    case 'youtube':
      return <Youtube className={iconClass} />
    case 'instagram':
      return <Instagram className={iconClass} />
    case 'rss':
      return <Rss className={iconClass} />
    case 'twitter':
      return <Twitter className={iconClass} />
    default:
      return null
  }
}

export const FooterClient: React.FC<FooterClientProps> = ({ data: initialData }) => {
  const { data } = useLivePreview<Footer>({
    initialData,
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
    depth: 2,
  })

  const logo = data?.branding?.logo as Media | undefined

  return (
    <footer className="bg-[#E8E8E8] text-black">
      {/* Top Border */}
      <div className="h-1 bg-[#E4A800]" />

      {/* Main Footer Content */}
      <div className="container mx-auto px-4">
        {/* Top Section - Logo and Social */}
        <div className="py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-black/10">
          <Link href="/" className="flex items-center gap-4">
            {logo?.url && (
              <div className="w-16 h-16 relative flex-shrink-0">
                <Image src={logo.url} alt={logo.alt || 'Logo'} fill className="object-contain" />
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
            <div className="flex items-center gap-2">
              {data.socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.url || '#'}
                  className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform || 'Social link'}
                >
                  <SocialIcon platform={social.platform || ''} />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Middle Section - Link Columns */}
        {data?.columns && data.columns.length > 0 && (
          <div className="py-8 border-b border-black/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {data.columns.map((column, index) => (
                <div key={index}>
                  <h3 className="text-xs font-bold uppercase tracking-wider mb-4">
                    {column.title}
                  </h3>
                  {column.type === 'links' && column.links && (
                    <ul className="space-y-2">
                      {column.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <Link
                            href={link.url || '#'}
                            className="text-sm hover:underline transition-all"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {column.type === 'text' && column.content && (
                    <p className="text-sm whitespace-pre-line">{column.content}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Section - Copyright and Links */}
        <div className="py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-sm text-black/70">{data?.bottom?.copyright}</p>

          {data?.bottom?.links && data.bottom.links.length > 0 && (
            <nav className="flex flex-wrap gap-4 md:gap-6">
              {data.bottom.links.map((link, index) => (
                <Link
                  key={index}
                  href={link.url || '#'}
                  className="text-sm underline hover:no-underline transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  )
}
