import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site-config';
import { breadcrumbSchema, graph, serviceSchema, webPageSchema } from '@/lib/schema';
import { SERVICES } from '@/lib/content/services';
import { AREAS } from '@/lib/content/areas';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, PageHero, SectionHeading, ServiceCard } from '@/components/sections/Sections';
import { WhatsAppLink } from '@/components/ui/ContactLinks';

const TITLE = 'Professional Cleaning & Nano Coating Services UAE | Nano Shield';
const DESCRIPTION =
  'Sofa, mattress, carpet, tile and kitchen floor cleaning plus fabric protection and nano coating in Dubai, Abu Dhabi and Sharjah. Request a free quotation.';
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/services', og: 'services' });

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/services',
            name: TITLE,
            description: DESCRIPTION,
            type: 'CollectionPage',
            hasBreadcrumb: true,
            dateModified: '2026-12-03',
            extra: { mainEntity: { '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/services/${s.slug}`), name: s.name })) } },
          }),
          breadcrumbSchema(CRUMBS),
          ...SERVICES.map((s) => serviceSchema(s)),
        )}
      />
      <PageHero
        eyebrow="Services"
        title="Professional cleaning & nano coating services"
        lead="Seven specialist services for upholstery, mattresses, carpets, tiles and floors — with optional fabric protection and nano coating to help your surfaces stay cleaner for longer."
        crumbs={CRUMBS}
        image={{ src: '/images/carpet-detail.jpg', alt: '' }}
      >
        <WhatsAppLink ctaLocation="services_hero" className="min-h-12 px-6 text-sm">Ask about a service</WhatsAppLink>
        <Link href="/contact#quote" className="btn-gold min-h-12 px-6 text-sm">Request a free quote</Link>
      </PageHero>

      <section aria-labelledby="cleaning-heading" className="container-page py-20">
        <SectionHeading id="cleaning-heading" eyebrow="Deep cleaning" title="Cleaning services" lead="Restore the look and feel of your soft furnishings and hard surfaces." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((s) => !['fabric-protection', 'nano-coating'].includes(s.slug)).map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      <section aria-labelledby="protection-heading" className="bg-sand">
        <div className="container-page py-20">
          <SectionHeading
            id="protection-heading"
            eyebrow="Protection"
            title="Protection services"
            lead="Applied after cleaning, these treatments help suitable surfaces resist everyday spills. They reduce absorption — they do not make anything stain-proof."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter((s) => ['fabric-protection', 'nano-coating'].includes(s.slug)).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="by-city-heading" className="container-page py-20">
        <SectionHeading id="by-city-heading" eyebrow="By location" title="Find services in your city" />
        <ul className="mt-8 flex flex-wrap gap-3">
          {AREAS.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`} className="btn-outline-dark min-h-11 px-5 text-sm">
                Cleaning services in {a.city}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand ctaLocation="services_mid_page" />
    </>
  );
}
