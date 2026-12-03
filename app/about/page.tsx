import Image from 'next/image';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { ORG_ID, breadcrumbSchema, graph, webPageSchema } from '@/lib/schema';
import { SERVICES } from '@/lib/content/services';
import { JsonLd } from '@/components/seo/JsonLd';
import { CheckList, CtaBand, PageHero, SectionHeading } from '@/components/sections/Sections';
import { WhatsAppLink } from '@/components/ui/ContactLinks';

const TITLE = 'About Nano Shield Fabric Glow | Surface Care UAE';
const DESCRIPTION =
  'Meet Nano Shield Fabric Glow: material-first cleaning and fabric protection for sofas, carpets, mattresses, tiles and floors in Dubai, Abu Dhabi and Sharjah.';
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/about', og: 'about' });

const VALUES = [
  { title: 'Respect for materials', text: 'Velvet, wool, linen, porcelain and grout all behave differently. We inspect and test before cleaning so the method suits the surface.' },
  { title: 'Honesty before the booking', text: 'If a stain is unlikely to come out fully, or protection is not worthwhile for a piece, we say so before you book.' },
  { title: 'Clear communication', text: 'Quotations are free and explained in plain language. You can reach us directly on WhatsApp, by phone or by email.' },
  { title: 'Care inside your home', text: 'We treat every property with respect, protect surrounding areas and leave you with practical aftercare advice.' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: '/about', name: TITLE, description: DESCRIPTION, type: 'AboutPage', hasBreadcrumb: true, dateModified: '2026-12-03', about: { '@id': ORG_ID } }), breadcrumbSchema(CRUMBS))} />
      <PageHero
        eyebrow="About us"
        title="Surface care with a premium standard"
        lead="Nano Shield Fabric Glow cleans and protects the fabrics and surfaces that make a home feel cared for — across Dubai, Abu Dhabi and Sharjah."
        crumbs={CRUMBS}
        image={{ src: '/images/fabric-detail.jpg', alt: '' }}
      />

      <section aria-labelledby="story-heading" className="container-page grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <SectionHeading id="story-heading" eyebrow="What we do" title="Cleaning that restores. Protection that helps it last." />
          <p className="mt-6 text-lg leading-relaxed text-ink/80">
            Our name reflects the two halves of our work. <strong>Fabric Glow</strong> is the deep cleaning that brings sofas, mattresses, carpets, tiles and
            floors back to their best. <strong>Nano Shield</strong> is the protective step that follows — fabric protection and nano coatings that help suitable
            surfaces resist everyday spills.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-ink/80">
            UAE homes face particular challenges: fine dust that settles deep into upholstery and rugs, air-conditioned rooms that rarely air out, and busy family
            and hosting spaces. We focus on careful, material-appropriate methods and honest advice, so you know what to expect before we begin.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
          <Image src="/images/hero-luxury-living-room.jpg" alt="Clean, elegant living room with a navy sofa and ivory rug" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section aria-labelledby="values-heading" className="bg-sand">
        <div className="container-page py-20">
          <SectionHeading id="values-heading" eyebrow="Our standards" title="How we work" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {VALUES.map((v) => (
              <div key={v.title} className="card p-7">
                <h3 className="text-2xl">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/75">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="container-page grid gap-12 py-20 lg:grid-cols-2">
        <div>
          <h2 id="services-heading" className="text-3xl sm:text-4xl">Our services</h2>
          <ul className="mt-6 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="font-medium text-navy-800 underline decoration-gold/70 underline-offset-4 hover:text-gold-dark">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-3xl sm:text-4xl">Where we work</h2>
          <p className="mt-6 leading-relaxed text-ink/80">
            We are a mobile service visiting customers in{' '}
            <Link href="/areas/dubai" className="font-medium text-navy-800 underline decoration-gold underline-offset-4">Dubai</Link>,{' '}
            <Link href="/areas/abu-dhabi" className="font-medium text-navy-800 underline decoration-gold underline-offset-4">Abu Dhabi</Link> and{' '}
            <Link href="/areas/sharjah" className="font-medium text-navy-800 underline decoration-gold underline-offset-4">Sharjah</Link>.
          </p>
          <div className="mt-6">
            <CheckList items={['Homes, apartments and villas', 'Holiday homes and rentals', 'Offices and commercial seating']} />
          </div>
          <WhatsAppLink ctaLocation="about" className="mt-8 min-h-12 px-6 text-sm">Talk to our team</WhatsAppLink>
        </div>
      </section>

      <CtaBand ctaLocation="about_mid_page" />
    </>
  );
}
