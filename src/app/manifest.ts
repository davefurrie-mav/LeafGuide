
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LeafGuide AI - Botanical Companion',
    short_name: 'LeafGuide',
    description: 'Identify plants and share your grow stories with AI.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f9faf7',
    theme_color: '#4a5d3f',
    orientation: 'portrait',
    scope: '/',
    icons: [
      {
        src: 'https://picsum.photos/seed/leafguide-icon-192/192/192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: 'https://picsum.photos/seed/leafguide-icon-512/512/512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
