import { BUSINESS, SITE_URL, absoluteUrl } from './site-config';
import type { Faq, Service } from './content/services';
import type { Guide } from './content/guides';

/**
 * JSON-LD builders. Only verified business data from site-config is used.
 * No ratings, reviews, prices or physical branch addresses are fabricated.
 */

export const ORG_ID = `${SITE_URL}/#organization`;
export const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type Json = Record<string, unknown>;

const areaServed = () =>
  BUSINESS.serviceAreas.map((a) => ({ '@type': 'City', name: a.name, sameAs: a.wikidata, containedInPlace: { '@type': 'Country', name: BUSINESS.country } }));

const contactPoint = () => [
  {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    areaServed: BUSINESS.countryCode,
    availableLanguage: ['English'],
  },
  {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: BUSINESS.secondaryPhoneE164,
    areaServed: BUSINESS.countryCode,
    availableLanguage: ['English'],
  },
];

export function organizationSchema(): Json {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    ...(BUSINESS.legalName ? { legalName: BUSINESS.legalName } : {}),
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: absoluteUrl(BUSINESS.logoPath), width: 512, height: 512 },
    email: BUSINESS.email,
    telephone: BUSINESS.phoneE164,
    contactPoint: [contactPoint()],
    ...(BUSINESS.sameAs.length ? { sameAs: BUSINESS.sameAs } : {}),
  };
}

export function localBusinessSchema(): Json {
  const a = BUSINESS.address;
  return {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SITE_URL,
    image: absoluteUrl('/og/home.jpg'),
    logo: absoluteUrl(BUSINESS.logoPath),
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    parentOrganization: { '@id': ORG_ID },
    contactPoint: contactPoint(),
    areaServed: areaServed(),
    knowsAbout: ['Sofa cleaning', 'Upholstery cleaning', 'Mattress cleaning', 'Carpet cleaning', 'Curtain cleaning', 'Dining chair cleaning', 'Tile and grout cleaning', 'Kitchen floor cleaning', 'Fabric protection', 'Nano coating'],
    ...(a
      ? { address: { '@type': 'PostalAddress', ...a } }
      : {}),
    ...(BUSINESS.openingHours
      ? {
          openingHoursSpecification: BUSINESS.openingHours.map((h) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: h.dayOfWeek,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    ...(BUSINESS.sameAs.length ? { sameAs: BUSINESS.sameAs } : {}),
  };
}

export function websiteSchema(): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    inLanguage: BUSINESS.language,
    publisher: { '@id': ORG_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]): Json {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(crumbs[crumbs.length - 1].path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function webPageSchema(opts: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage';
  hasBreadcrumb?: boolean;
  dateModified?: string;
  about?: Json;
  extra?: Json;
}): Json {
  const url = absoluteUrl(opts.path);
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: BUSINESS.language,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    ...(opts.hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.about ? { about: opts.about } : {}),
    ...(opts.extra ?? {}),
  };
}

export function serviceSchema(service: Service, cityName?: string): Json {
  const url = absoluteUrl(`/services/${service.slug}`);
  return {
    '@type': 'Service',
    '@id': cityName ? `${url}#service-${cityName.toLowerCase().replace(/\s+/g, '-')}` : `${url}#service`,
    name: cityName ? `${service.name} in ${cityName}` : service.name,
    serviceType: service.name,
    description: service.summary,
    url,
    provider: { '@id': BUSINESS_ID },
    areaServed: cityName
      ? areaServed().filter((a) => a.name === cityName)
      : areaServed().filter((a) => service.areas.includes(BUSINESS.serviceAreas.find((s) => s.name === a.name)?.slug ?? '')),
    image: absoluteUrl(service.image.src),
  };
}

export function faqSchema(faqs: Faq[], path: string): Json {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function articleSchema(guide: Guide): Json {
  const url = absoluteUrl(`/guides/${guide.slug}`);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: guide.title,
    description: guide.metaDescription,
    image: [absoluteUrl(guide.image.src)],
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: BUSINESS.language,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    author: { '@type': 'Organization', name: BUSINESS.name, url: SITE_URL },
    publisher: { '@id': ORG_ID },
  };
}

/** Wraps nodes into a single @graph document. */
export function graph(...nodes: Json[]): Json {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** Safe serialisation for inline <script type="application/ld+json">. */
export function serializeJsonLd(data: Json): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}
