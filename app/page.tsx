import Image from 'next/image';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { graph, webPageSchema } from '@/lib/schema';
import { SERVICES } from '@/lib/content/services';
import { AREAS } from '@/lib/content/areas';
import { GUIDES } from '@/lib/content/guides';
import { GENERAL_FAQS } from '@/lib/content/faqs';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, FaqList, Reviews, SectionHeading, ServiceCard, CheckList } from '@/components/sections/Sections';
import { EmailLink, PhoneLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { ArrowIcon, PinIcon, ShieldIcon, SparkIcon } from '@/components/ui/Icons';
import { QuoteForm } from '@/components/forms/QuoteForm';

const TITLE = 'Nano Shield Fabric Glow | Premium Cleaning & Fabric Protection UAE';
const DESCRIPTION =
  'Discover professional sofa, mattress, carpet, tile and floor cleaning with advanced fabric and surface protection in Dubai, Abu Dhabi and Sharjah.';

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/', og: 'home' });

const STEPS = [
  { title: 'Tell us what needs care', text: 'Send a WhatsApp message or use the quote form. Photos are optional but help us understand the job.' },
  { title: 'Receive a clear quotation', text: 'We recommend the right service for each material and confirm a free, no-obligation quotation.' },
  { title: 'We clean at your property', text: 'Our team visits at an agreed time and cleans using methods suited to each surface.' },
  { title: 'Protect and maintain', text: 'Add fabric protection or nano coating if it suits you, and receive practical aftercare advice.' },
];

const PRINCIPLES = [
  { icon: SparkIcon, title: 'Material-first approach', text: 'Every fabric and surface is checked before we start, so the method suits the material — not the other way round.' },
  { icon: ShieldIcon, title: 'Cleaning plus protection', text: 'Restore your surfaces, then help keep them that way with optional fabric protection or nano coating.' },
  { icon: PinIcon, title: 'Across three emirates', text: 'We serve homes and businesses in Dubai, Abu Dhabi and Sharjah from a single, easy point of contact.' },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: '/', name: TITLE, description: DESCRIPTION, dateModified: '2026-12-03' }))} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-ivory">
        <Image
          src="/images/hero-luxury-living-room.jpg"
          alt="Bright luxury living room with a navy velvet sofa, cream cushions and a clean wool rug"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="-z-10 object-cover object-right"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/10" aria-hidden="true" />
        <div className="container-page flex min-h-[calc(100svh-72px)] max-h-[880px] flex-col justify-center py-16 sm:py-24">
          <p className="eyebrow-light">Dubai · Abu Dhabi · Sharjah</p>
          <h1 className="mt-4 max-w-3xl text-[2.6rem] leading-[1.04] text-ivory sm:text-6xl lg:text-7xl">
            Premium cleaning &amp; fabric protection for UAE homes
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85">
            Professional sofa, mattress, carpet, tile and floor cleaning — followed by fabric and surface protection that helps your interiors stay fresh for
            longer.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <WhatsAppLink ctaLocation="hero" className="min-h-13 px-7 text-base">
              Get a quote on WhatsApp
            </WhatsAppLink>
            <Link href="/contact#quote" className="btn-gold min-h-13 px-7 text-base">
              Request a free quote
            </Link>
          </div>
          <ul className="mt-10 grid max-w-2xl gap-x-8 gap-y-3 text-sm text-ivory/85 sm:grid-cols-2">
            {['Free, no-obligation quotations', 'Methods matched to each material', 'Optional fabric protection & nano coating', 'Direct contact on WhatsApp'].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-heading" className="container-page py-20 sm:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow="Our services"
            title="Cleaning and protection for every surface"
            lead="From everyday family sofas to kitchen grout, each service is tailored to the material in front of us."
          />
          <Link href="/services" className="btn-outline-dark min-h-11 shrink-0 px-5 text-sm">
            View all services <ArrowIcon />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(0, 6).map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      {/* Clean then protect */}
      <section aria-labelledby="protect-heading" className="bg-sand">
        <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image src="/images/fabric-detail.jpg" alt="A water droplet sitting on the surface of navy upholstery fabric" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading
              id="protect-heading"
              eyebrow="Clean, then protect"
              title="Why protection works best after a professional clean"
              lead="Cleaning removes the soil and stains already in your fabric. Protection is then applied to the clean surface to help future spills bead up instead of soaking straight in."
            />
            <div className="mt-8">
              <CheckList
                items={[
                  'More time to blot spills before they become stains',
                  'Suitable for many sofas, rugs, mattresses and tiled surfaces',
                  'Honest advice — we tell you when protection is not needed',
                ]}
              />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services/fabric-protection" className="btn-navy min-h-12 px-6 text-sm">Fabric protection</Link>
              <Link href="/guides/cleaning-vs-fabric-protection" className="btn-outline-dark min-h-12 px-6 text-sm">Cleaning vs protection guide</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="container-page py-20 sm:py-28">
        <SectionHeading id="process-heading" eyebrow="How it works" title="A simple, transparent process" align="center" />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card relative p-6 pt-10">
              <span className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-display text-lg text-gold" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="text-2xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Principles */}
      <section aria-labelledby="why-heading" className="bg-navy-900 text-ivory">
        <div className="container-page py-20 sm:py-24">
          <p className="eyebrow-light">Why Nano Shield</p>
          <h2 id="why-heading" className="mt-3 max-w-2xl text-3xl text-ivory sm:text-4xl">Careful work, honest advice and clear communication</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-ivory/10 bg-white/[0.03] p-7">
                <Icon className="h-8 w-8 text-gold" />
                <h3 className="mt-5 text-2xl text-ivory">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section aria-labelledby="areas-heading" className="container-page py-20 sm:py-28">
        <SectionHeading
          id="areas-heading"
          eyebrow="Service areas"
          title="Serving Dubai, Abu Dhabi and Sharjah"
          lead="We come to you. Explore what we offer in your city and the questions local customers ask most."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {AREAS.map((a) => (
            <Link key={a.slug} href={`/areas/${a.slug}`} className="card group flex flex-col p-7 transition-colors hover:border-gold">
              <PinIcon className="h-7 w-7 text-gold-dark" />
              <h3 className="mt-4 text-3xl">{a.city}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{a.services.length} services available, including {a.services.slice(0, 3).map((s) => SERVICES.find((x) => x.slug === s.slug)?.phrase).join(', ')}.</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                Cleaning in {a.city} <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand ctaLocation="mid_page" />

      <Reviews />

      {/* FAQ preview */}
      <section aria-labelledby="faq-heading" className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <SectionHeading id="faq-heading" eyebrow="FAQ" title="Questions customers often ask" lead="Clear answers about our services, coverage and how to book." />
          <Link href="/faq" className="btn-outline-dark mt-8 min-h-11 px-5 text-sm">
            All FAQs <ArrowIcon />
          </Link>
        </div>
        <FaqList faqs={GENERAL_FAQS.slice(0, 5)} />
      </section>

      {/* Guides */}
      <section aria-labelledby="guides-heading" className="bg-sand">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading id="guides-heading" eyebrow="Care guides" title="Practical advice for looking after your home" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {GUIDES.slice(0, 3).map((g) => (
              <article key={g.slug} className="card group relative overflow-hidden">
                <div className="relative aspect-[16/9]">
                  <Image src={g.image.src} alt={g.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl">
                    <Link href={`/guides/${g.slug}`} className="after:absolute after:inset-0">{g.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-ink/75">{g.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section id="quote" aria-labelledby="quote-heading" className="container-page grid scroll-mt-24 gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading
            id="quote-heading"
            eyebrow="Free quotation"
            title="Tell us what needs cleaning"
            lead="Share a few details and we will reply with a clear, no-obligation quotation. Prefer to talk? Message or call us directly."
          />
          <ul className="mt-8 space-y-4 text-ink/85">
            <li><WhatsAppLink ctaLocation="home_contact" className="min-h-12 px-6 text-sm">WhatsApp +971 52 512 5623</WhatsAppLink></li>
            <li><PhoneLink ctaLocation="home_contact" className="inline-flex items-center gap-2 font-medium hover:text-gold-dark" /></li>
            <li><EmailLink ctaLocation="home_contact" className="inline-flex items-center gap-2 font-medium hover:text-gold-dark" /></li>
          </ul>
        </div>
        <QuoteForm formLocation="home_page" />
      </section>
    </>
  );
}
