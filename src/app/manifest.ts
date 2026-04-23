import type { MetadataRoute } from 'next'
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'KPS — Katedra počítačových sietí',
    short_name: 'KPS',
    description:
      'Oficiálna stránka Katedry počítačových sietí na Fakulte elektrotechniky a informatiky Technickej univerzity v Košiciach. Štúdium, laboratóriá, výskum a zamestnanci katedry.',
    start_url: '/sk',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#EAAA00',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '16x16',
        type: 'image/x-icon',
      },
    ],
  }
}
