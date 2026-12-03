import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildMetadata, type OgImageKey } from '@/lib/seo';
import { breadcrumbSchema, faqSchema, graph, serviceSchema, webPageSchema } from '@/lib/schema';
import { AREAS, getArea } from '@/lib/content/areas';
import { getService } from '@/lib/content/services';
import { JsonLd } from '@/components/seo/JsonLd';
import { TrackView } from '@/components/analytics/TrackView';
import { CheckList, CtaBand, FaqList, PageHero, SectionHeading } from '@/components/sections/Sections';
import { PhoneLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { ArrowIcon } from '@/components/ui/Icons';
import { QuoteForm } from '@/components/forms/QuoteForm';

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ city: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getArea((await params).city);
  if (!area) return {};
  return buildMetadata({ title: area.metaTitle, description: area.metaDescription, path: `/areas/${area.slug}`, og: area.slug as OgImageKey });
}

const HERO_IMAGES: Record<string, { src: string; alt: string }> = {
  dubai: { src: '/images/hero-luxury-living-room.jpg', alt: '' },
  'abu-dhabi': { src: '/images/carpet-detail.jpg', alt: '' },
  sharjah: { src: '/images/bedroom-mattress.jpg', alt: '' },
};

export default async function AreaPage({ params }: Props) {
  const area = getArea((await params).city);
  if (!area) notFound();

  const path = `/areas/${area.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service areas', path: '/areas' },
    { name: area.city, path },
  ];
  const services = area.services
    .map((s) => ({ ...s, service: getService(s.slug) }))
    .filter((s): s is typeof s & { service: NonNullable<typeof s.service> } => Boolean(s.service));
  const others = AREAS.filter((a) => a.slug !== area.slug);

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path,
            name: area.metaTitle,
            description: area.metaDescription,
            hasBreadcrumb: true,
            dateModified: area.updatedAt,
            about: { '@type': 'City', name: area.city },
          }),
          breadcrumbSchema(crumbs),
          ...services.map((s) => serviceSchema(s.service, area.city)),
          faqSchema(area.faqs, path),
        )}
      />
      <TrackView event="location_view" params={{ location: area.city }} />

      <PageHero eyebrow={`Service area · ${area.city}`} title={area.headline} lead={area.intro[0]} crumbs={crumbs} image={HERO_IMAGES[area.slug]}>
        <WhatsAppLink ctaLocation="area_hero" context={{ city: area.city }} className="min-h-12 px-6 text-sm">
          WhatsApp from {area.city}
        </WhatsAppLink>
        <Link href="#quote" className="btn-gold min-h-12 px-6 text-sm">Request a free quote</Link>
      </PageHero>

      <section aria-labelledby="intro-heading" className="container-page grid gap-12 py-20 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 id="intro-heading" className="text-3xl sm:text-4xl">Surface care for {area.city} homes and businesses</h2>
          {area.intro.slice(1).map((p) => (
            <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-ink/80">{p}</p>
          ))}
          <p className="mt-5 leading-relaxed text-ink/70">
            We are a mobile service — our team comes to your property in {area.city}. Prefer to talk first? Call{' '}
            <PhoneLink ctaLocation="area_intro" className="inline-flex items-center gap-1 font-semibold text-navy-800 underline decoration-gold underline-offset-4" />.
          </p>
        </div>
        <div className="card p-7">
          <h3 className="text-2xl">Property types we visit</h3>
          <div className="mt-4">
            <CheckList items={area.propertyTypes} />
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="bg-sand">
        <div className="container-page py-20">
          <SectionHeading id="services-heading" eyebrow={`Services in ${area.city}`} title={`What we offer in ${area.city}`} />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ slug, note, service }) => (
              <li key={slug} className="card flex flex-col p-6">
                <h3 className="text-2xl">
                  <Link href={`/services/${slug}`} className="hover:text-gold-dark">
                    {service.name} in {area.city}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{note}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link href={`/services/${slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                    Service details <ArrowIcon />
                  </Link>
                  <WhatsAppLink ctaLocation="area_service_card" context={{ service: service.phrase, city: area.city, serviceSlug: slug }} variant="outline-dark" className="ml-auto min-h-10 px-4 text-xs">
                    Ask on WhatsApp
                  </WhatsAppLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="needs-heading" className="container-page py-20">
        <SectionHeading id="needs-heading" eyebrow="Local requirements" title={`What ${area.city} customers ask us for`} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {area.localNeeds.map((n) => (
            <div key={n.title} className="rounded-2xl border-t-4 border-gold bg-white p-6 shadow-sm">
              <h3 className="text-2xl">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{n.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title={`Book cleaning in ${area.city}`} text={`Send us what needs cleaning and your area in ${area.city}. We will confirm availability and a free quotation.`} context={{ city: area.city }} ctaLocation="area_mid_page" />

      <section aria-labelledby="faq-heading" className="container-page py-20">
        <SectionHeading id="faq-heading" eyebrow="Local FAQ" title={`${area.city} cleaning questions`} />
        <div className="mt-8 max-w-4xl">
          <FaqList faqs={area.faqs} />
        </div>
      </section>

      <section id="quote" aria-labelledby="quote-heading" className="scroll-mt-24 bg-sand">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading id="quote-heading" eyebrow="Free quotation" title={`Request a quote in ${area.city}`} lead="No account needed. Tell us what needs cleaning and we will reply with a clear quotation." />
            <p className="mt-8 text-sm text-ink/70">
              Also serving{' '}
              {others.map((o, i) => (
                <span key={o.slug}>
                  <Link href={`/areas/${o.slug}`} className="font-medium text-navy-700 underline decoration-gold underline-offset-4">{o.city}</Link>
                  {i < others.length - 1 ? ' and ' : '.'}
                </span>
              ))}
            </p>
          </div>
          <QuoteForm defaultCity={area.city} formLocation="area_page" />
        </div>
      </section>
    </>
  );
}
