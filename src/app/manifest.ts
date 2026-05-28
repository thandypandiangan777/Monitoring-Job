
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'RS Advent Bandung Maintenance',
    short_name: 'RSAB-Ops',
    description: 'Electrical Maintenance Operations Portal for RS Advent Bandung',
    start_url: '/',
    display: 'standalone',
    background_color: '#0c111d',
    theme_color: '#4775ff',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
