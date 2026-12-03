/**
 * Single source of truth for Nano Shield business information.
 *
 * IMPORTANT — only verified business facts belong in this file. Everything in
 * here is published in page content, JSON-LD structured data, llms.txt and
 * llms-full.txt. Leave a field as `null` / empty until the business owner has
 * confirmed it. Do NOT invent addresses, branches, opening hours, social
 * profiles, ratings or review counts.
 *
 * This module must stay dependency-free (no "@/..." imports) so it can be
 * imported by Node scripts and unit tests as well as by Next.js.
 */

export const PRODUCTION_SITE_URL = 'https://nanoshieldfabricglow.com';

/** Hosts that must never appear in canonical URLs, sitemaps or social tags. */
const NON_PRODUCTION_HOST_PATTERNS = [
  /localhost/i,
  /127\.0\.0\.1/,
  /0\.0\.0\.0/,
  /\.local$/i,
  /\.vercel\.app$/i,
  /\.netlify\.app$/i,
  /\.e2b\.app$/i,
  /\.ngrok/i,
];

/**
 * Resolve the canonical site origin.
 *
 * `NEXT_PUBLIC_SITE_URL` may override the default production domain (e.g. if
 * the business moves to the www sub-domain), but localhost / preview hosts are
 * always rejected so they can never leak into canonical URLs or the sitemap.
 */
export function resolveSiteUrl(raw: string | undefined = process.env.NEXT_PUBLIC_SITE_URL): string {
  if (!raw) return PRODUCTION_SITE_URL;
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== 'https:') return PRODUCTION_SITE_URL;
    if (NON_PRODUCTION_HOST_PATTERNS.some((re) => re.test(url.hostname))) return PRODUCTION_SITE_URL;
    return url.origin;
  } catch {
    return PRODUCTION_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();

/** Build an absolute production URL for a site path ("/services" -> "https://…/services"). */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

/**
 * Indexing is ON by default. It is only switched off for explicit preview /
 * staging deployments so that production pages are never accidentally noindexed.
 */
export function isIndexingAllowed(): boolean {
  if (process.env.SITE_NOINDEX === 'true') return false;
  if (process.env.VERCEL_ENV === 'preview') return false;
  return true;
}

export type PostalAddress = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode?: string;
  addressCountry: 'AE';
};

export type OpeningHours = {
  /** e.g. ["Monday","Tuesday"] */
  dayOfWeek: string[];
  /** 24h "HH:MM" */
  opens: string;
  closes: string;
};

export const BUSINESS = {
  name: 'Nano Shield Fabric Glow',
  shortName: 'Nano Shield',
  legalName: null as string | null,
  tagline: 'Premium Surface Care & Protection',
  /** Supporting identity line used alongside the logo. */
  supportingIdentity: 'Fabric Glow | Surface Care & Protection',
  description:
    'Nano Shield Fabric Glow provides professional sofa, mattress, carpet, tile and floor cleaning together with fabric and surface protection for homes and businesses in Dubai, Abu Dhabi and Sharjah.',
  url: SITE_URL,
  email: 'info@nanoshieldfabricglow.com',
  phoneE164: '+971525125623',
  phoneDisplay: '+971 52 512 5623',
  /** Digits only, as required by wa.me links. Primary number for quotations. */
  whatsappNumber: '971525125623',
  /** Additional direct contact number (calls). Supplied and verified by the owner. */
  secondaryPhoneE164: '+971521202908',
  secondaryPhoneDisplay: '+971 52 120 2908',
  /**
   * Additional contact email, displayed on the website as the owner requested.
   * Receives lead notifications only when LEAD_SECONDARY_NOTIFICATION_EMAIL is configured.
   */
  secondaryEmail: 'sandeshjoshi2020@gmail.com',
  country: 'United Arab Emirates',
  countryCode: 'AE',
  language: 'en-AE',
  ogLocale: 'en_AE',
  /**
   * Verified physical business address. Leave `null` until confirmed by the
   * owner — structured data and contact pages automatically include it once set.
   */
  address: null as PostalAddress | null,
  /** Verified opening hours. Leave `null` until confirmed. */
  openingHours: null as OpeningHours[] | null,
  /** Official social profile URLs (Instagram, Facebook, LinkedIn, TikTok…). Add only real, owned profiles. */
  sameAs: [] as string[],
  /** Cities served. Service area only — no physical branches are implied. */
  serviceAreas: [
    { name: 'Dubai', slug: 'dubai', wikidata: 'https://www.wikidata.org/wiki/Q612' },
    { name: 'Abu Dhabi', slug: 'abu-dhabi', wikidata: 'https://www.wikidata.org/wiki/Q1519' },
    { name: 'Sharjah', slug: 'sharjah', wikidata: 'https://www.wikidata.org/wiki/Q160051' },
  ],
  logoPath: '/logo-512.png',
  logoSvgPath: '/logo.svg',
} as const;

export const CONTACT_LINKS = {
  tel: `tel:${BUSINESS.phoneE164}`,
  telSecondary: `tel:${BUSINESS.secondaryPhoneE164}`,
  mailto: `mailto:${BUSINESS.email}`,
  mailtoSecondary: `mailto:${BUSINESS.secondaryEmail}`,
} as const;
