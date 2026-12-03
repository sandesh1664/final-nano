import type { MetadataRoute } from 'next';
import { getPublicRoutes } from '@/lib/routes';
import { absoluteUrl } from '@/lib/site-config';
import { SERVICES } from '@/lib/content/services';
import { GUIDES } from '@/lib/content/guides';

/**
 * Dynamic sitemap.xml generated from the public page registry. Only canonical
 * production URLs (never localhost/preview) and only indexable pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const images: Record<string, string[]> = {
    '/': ['/images/hero-luxury-living-room.jpg', '/images/fabric-detail.jpg'],
    ...Object.fromEntries(SERVICES.map((s) => [`/services/${s.slug}`, [s.image.src]])),
    ...Object.fromEntries(GUIDES.map((g) => [`/guides/${g.slug}`, [g.image.src]])),
  };
  return getPublicRoutes().map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: r.lastModified, // W3C date (YYYY-MM-DD) — the date the page content last changed
    changeFrequency: r.changeFrequency,
    priority: r.priority,
    ...(images[r.path] ? { images: images[r.path].map((src) => absoluteUrl(src)) } : {}),
  }));
}
