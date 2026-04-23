import type { MetadataRoute } from 'next'
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'KEMT FEI TUKE',
    short_name: 'KEMT',
    description:
      'Modern web application for the Department of Electronics and Multimedia Communications at FEI TUKE.',
    start_url: '/sk',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#A78B25',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
    ],
  }
}
