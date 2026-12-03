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

/**
 * One-page navigation: every primary section lives on the homepage.
 * hrefs are absolute ("/#id") so they also work from the supporting detail pages.
 */
export const HOME_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'before-after', label: 'Before & After' },
  { id: 'process', label: 'Our Process' },
  { id: 'coverage', label: 'UAE Coverage' },
  { id: 'contact', label: 'Contact' },
] as const;

export type HomeSectionId = (typeof HOME_SECTIONS)[number]['id'];

export const MAIN_NAV = HOME_SECTIONS.map((s) => ({ id: s.id, href: `/#${s.id}`, label: s.label }));

/** The quotation form anchor (inside the contact section). */
export const QUOTE_HREF = '/#quote';
