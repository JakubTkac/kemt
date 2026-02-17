import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: 'KEMT Faculty',
  images: [
    {
      url: `${getServerSideURL()}/kemt_logo.webp`,
    },
  ],
  siteName: 'KEMT Faculty',
  title: 'KEMT Faculty',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
