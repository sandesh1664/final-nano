import type { Metadata } from 'next';
import { BUSINESS, SITE_URL, absoluteUrl, isIndexingAllowed } from './site-config';

export type OgImageKey =
  | 'home'
  | 'services'
  | 'about'
  | 'contact'
  | 'areas'
  | 'dubai'
  | 'abu-dhabi'
  | 'sharjah'
  | 'guides'
  | 'faq';

/** Pre-rendered 1200×630 JPEG social images in /public/og (see scripts/generate-og-images.mjs). */
export const OG_IMAGES: Record<OgImageKey, { path: string; alt: string }> = {
  home: { path: '/og/home.jpg', alt: 'Nano Shield — Premium surface care and protection in Dubai, Abu Dhabi and Sharjah' },
  services: { path: '/og/services.jpg', alt: 'Nano Shield professional cleaning and nano coating services in the UAE' },
  about: { path: '/og/about.jpg', alt: 'About Nano Shield Fabric Glow — surface care specialists in the UAE' },
  contact: { path: '/og/contact.jpg', alt: 'Contact Nano Shield for a free cleaning quotation in the UAE' },
  areas: { path: '/og/areas.jpg', alt: 'Nano Shield service areas: Dubai, Abu Dhabi and Sharjah' },
  dubai: { path: '/og/dubai.jpg', alt: 'Nano Shield sofa, carpet and mattress cleaning in Dubai' },
  'abu-dhabi': { path: '/og/abu-dhabi.jpg', alt: 'Nano Shield sofa and carpet cleaning in Abu Dhabi' },
  sharjah: { path: '/og/sharjah.jpg', alt: 'Nano Shield sofa, carpet and tile cleaning in Sharjah' },
  guides: { path: '/og/guides.jpg', alt: 'Nano Shield fabric, carpet and tile care guides' },
  faq: { path: '/og/faq.jpg', alt: 'Nano Shield frequently asked questions' },
};

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  og?: OgImageKey;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  /** Set to true only for genuinely non-indexable pages. */
  noindex?: boolean;
};

/**
 * Builds complete, page-specific metadata. Because Next.js shallow-merges
 * nested objects (openGraph, twitter, robots) between segments, every page
 * receives the full set of fields here rather than relying on inheritance.
 */
export function buildMetadata({
  title,
  description,
  path,
  og = 'home',
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex = false,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const image = OG_IMAGES[og];
  const imageUrl = absoluteUrl(image.path);
  const index = !noindex && isIndexingAllowed();

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { 'en-AE': url, 'x-default': url },
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type,
      url,
      siteName: BUSINESS.name,
      title,
      description,
      locale: BUSINESS.ogLocale,
      images: [{ url: imageUrl, secureUrl: imageUrl, width: 1200, height: 630, alt: image.alt, type: 'image/jpeg' }],
      ...(type === 'article' ? { publishedTime, modifiedTime, authors: [SITE_URL] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: imageUrl, alt: image.alt }],
    },
  };
}
