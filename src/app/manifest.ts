import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LeafGuide AI',
    short_name: 'LeafGuide',
    description: 'Your Botanical Companion with AI plant identification and community stories.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f9faf7',
    theme_color: '#4a5d3f',
    icons: [
      {
        src: 'https://picsum.photos/seed/leafguide-icon-192/192/192',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: 'https://picsum.photos/seed/leafguide-icon-512/512/512',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
