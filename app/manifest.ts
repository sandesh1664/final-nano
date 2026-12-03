import type { MetadataRoute } from 'next';
import { BUSINESS } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS.name,
    short_name: BUSINESS.shortName,
    description: BUSINESS.description,
    start_url: '/',
    display: 'browser',
    background_color: '#f7f5f0',
    theme_color: '#101b2b',
    lang: 'en-AE',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  };
}
