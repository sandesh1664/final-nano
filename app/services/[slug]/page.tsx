import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqSchema, graph, serviceSchema, webPageSchema } from '@/lib/schema';
import { SERVICES, getService } from '@/lib/content/services';
import { AREAS } from '@/lib/content/areas';
import { getGuide } from '@/lib/content/guides';
import { JsonLd } from '@/components/seo/JsonLd';
import { TrackView } from '@/components/analytics/TrackView';
import { CheckList, CtaBand, FaqList, PageHero, SectionHeading, ServiceCard } from '@/components/sections/Sections';
import { WhatsAppLink } from '@/components/ui/ContactLinks';
import { ArrowIcon } from '@/components/ui/Icons';
import { QuoteForm } from '@/components/forms/QuoteForm';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return buildMetadata({ title: service.metaTitle, description: service.metaDescription, path: `/services/${service.slug}`, og: 'services' });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.name, path },
  ];
  const related = service.relatedServices.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const guides = service.relatedGuides.map(getGuide).filter((g): g is NonNullable<typeof g> => Boolean(g));
  const areas = AREAS.filter((a) => service.areas.includes(a.slug));

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: service.metaTitle, description: service.metaDescription, hasBreadcrumb: true, dateModified: service.updatedAt, about: { '@id': String(serviceSchema(service)['@id']) } }),
          breadcrumbSchema(crumbs),
          serviceSchema(service),
          faqSchema(service.faqs, path),
        )}
      />
      <TrackView event="service_view" params={{ service_name: service.slug }} />

      <PageHero eyebrow="Dubai · Abu Dhabi · Sharjah" title={service.name} lead={service.summary} crumbs={crumbs} image={service.image}>
        <WhatsAppLink ctaLocation="service_hero" context={{ service: service.phrase, serviceSlug: service.slug }} className="min-h-12 px-6 text-sm">
          WhatsApp for a quote
        </WhatsAppLink>
        <Link href="#quote" className="btn-gold min-h-12 px-6 text-sm">Request a free quote</Link>
      </PageHero>

      <section aria-labelledby="overview-heading" className="container-page grid gap-12 py-20 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h2 id="overview-heading" className="text-3xl sm:text-4xl">About our {service.phrase} service</h2>
          {service.intro.map((p) => (
            <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-ink/80">{p}</p>
          ))}
          <h3 className="mt-10 text-2xl">Suitable for</h3>
          <div className="mt-4">
            <CheckList items={service.suitableFor} />
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden rounded-3xl shadow-xl">
          <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section aria-labelledby="process-heading" className="bg-sand">
        <div className="container-page py-20">
          <SectionHeading id="process-heading" eyebrow="Our process" title={`How we approach ${service.phrase}`} />
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.process.map((step, i) => (
              <li key={step.title} className="card p-6">
                <span className="font-display text-3xl text-gold-dark" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="know-heading" className="container-page grid gap-12 py-20 lg:grid-cols-2">
        <div>
          <h2 id="know-heading" className="text-3xl sm:text-4xl">Good to know</h2>
          <ul className="mt-6 space-y-4">
            {service.goodToKnow.map((g) => (
              <li key={g} className="rounded-xl border-l-4 border-gold bg-white p-4 text-ink/85 shadow-sm">{g}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-3xl sm:text-4xl">Available in</h2>
          <ul className="mt-6 grid gap-3">
            {areas.map((a) => (
              <li key={a.slug} className="card flex flex-wrap items-center justify-between gap-3 p-4">
                <Link href={`/areas/${a.slug}`} className="font-semibold text-navy-900 underline decoration-gold underline-offset-4 hover:text-gold-dark">
                  {service.name} in {a.city}
                </Link>
                <WhatsAppLink ctaLocation="service_area_list" context={{ service: service.phrase, city: a.city, serviceSlug: service.slug }} variant="outline-dark" className="min-h-10 px-4 text-xs">
                  WhatsApp
                </WhatsAppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={`Get a free ${service.phrase} quotation`}
        text="Send us the details — or a few photos — and we will recommend the right approach for your surfaces."
        context={{ service: service.phrase, serviceSlug: service.slug }}
        ctaLocation="service_mid_page"
      />

      <section aria-labelledby="faq-heading" className="container-page py-20">
        <SectionHeading id="faq-heading" eyebrow="FAQ" title={`${service.name}: common questions`} />
        <div className="mt-8 max-w-4xl">
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      {guides.length > 0 && (
        <section aria-labelledby="guides-heading" className="container-page pb-20">
          <h2 id="guides-heading" className="text-3xl">Helpful guides</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="card flex items-center justify-between gap-4 p-5 hover:border-gold">
                  <span>
                    <span className="block font-semibold text-navy-900">{g.title}</span>
                    <span className="mt-1 block text-sm text-ink/70">{g.excerpt}</span>
                  </span>
                  <ArrowIcon className="h-5 w-5 shrink-0 text-gold-dark" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="quote" aria-labelledby="quote-heading" className="scroll-mt-24 bg-sand">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            id="quote-heading"
            eyebrow="Free quotation"
            title={`Request a ${service.phrase} quote`}
            lead="Tell us the quantity or approximate size, the material and your city. Photos are optional but help us quote accurately."
          />
          <QuoteForm defaultService={service.slug} formLocation="service_page" />
        </div>
      </section>

      <section aria-labelledby="related-heading" className="container-page py-20">
        <h2 id="related-heading" className="text-3xl sm:text-4xl">Related services</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
    </>
  );
}
