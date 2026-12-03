import { SERVICES } from './content/services';
import { AREAS } from './content/areas';
import { GUIDES } from './content/guides';

/**
 * Registry of every public, indexable page. Used by sitemap.xml, llms.txt and
 * the SEO audit script. API routes, verification endpoints and the 404 page
 * are intentionally absent.
 *
 * `lastModified` must reflect when the page CONTENT last changed — update the
 * date when you edit a page.
 */
export type PublicRoute = {
  path: string;
  lastModified: string;
  changeFrequency: 'weekly' | 'monthly' | 'yearly';
  priority: number;
};

const STATIC_ROUTES: PublicRoute[] = [
  { path: '/', lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 1 },
  { path: '/services', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/areas', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', lastModified: '2026-12-03', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/contact', lastModified: '2026-12-03', changeFrequency: 'yearly', priority: 0.8 },
  { path: '/faq', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/guides', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privacy-policy', lastModified: '2026-12-03', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/cookie-policy', lastModified: '2026-12-03', changeFrequency: 'yearly', priority: 0.2 },
];

export function getPublicRoutes(): PublicRoute[] {
  return [
    ...STATIC_ROUTES,
    ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, lastModified: s.updatedAt, changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...AREAS.map((a) => ({ path: `/areas/${a.slug}`, lastModified: a.updatedAt, changeFrequency: 'monthly' as const, priority: 0.85 })),
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, lastModified: g.updatedAt, changeFrequency: 'yearly' as const, priority: 0.5 })),
  ];
}

export const MAIN_NAV = [
  { href: '/services', label: 'Services' },
  { href: '/areas', label: 'Areas' },
  { href: '/about', label: 'About' },
  { href: '/guides', label: 'Guides' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const;
