import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, CircleCheckBig, MapPin, Search, ShieldCheck, SlidersHorizontal, Sparkles } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/schema';
import { BUSINESS } from '@/lib/site-config';
import { GENERAL_FAQS } from '@/lib/content/faqs';
import { ABOUT_POINTS, COMPARISONS, COVERAGE, HOME_FAQ_QUESTIONS, PROCESS_STEPS, SHOWCASE_SERVICES, WHY_POINTS } from '@/lib/content/home';
import { whatsappUrl } from '@/lib/whatsapp';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqList } from '@/components/sections/Sections';
import { EmailLink, PhoneLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { UaeFlag } from '@/components/ui/UaeFlag';
import { QuoteLink } from '@/components/layout/QuoteLink';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { SectionLink } from '@/components/home/SectionLink';
import { BeforeAfterShowcase } from '@/components/home/BeforeAfterShowcase';
import { ServicesShowcase } from '@/components/home/ServicesShowcase';
import { UaeMap } from '@/components/home/UaeMap';

const TITLE = 'Nano Shield Fabric Glow | Premium Cleaning & Fabric Protection UAE';
const DESCRIPTION =
  'Premium sofa, mattress, carpet, curtain, tile and floor cleaning with advanced fabric and surface protection for homes in Dubai, Abu Dhabi and Sharjah.';

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/', og: 'home' });

const STEP_ICONS = { search: Search, sliders: SlidersHorizontal, sparkles: Sparkles, shield: ShieldCheck, check: CircleCheckBig } as const;

function SectionIntro({
  index,
  eyebrow,
  title,
  lead,
  tone = 'dark',
  id,
  className = '',
  flag = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: 'dark' | 'light';
  id: string;
  className?: string;
  flag?: boolean;
}) {
  const light = tone === 'light';
  return (
    <div className={className}>
      <p className={`flex items-center gap-4 text-xs font-semibold tracking-[0.24em] uppercase ${light ? 'text-gold' : 'text-gold-dark'}`}>
        <span className="font-display text-base tracking-normal">{index}</span>
        <span aria-hidden="true" className={`h-px w-10 ${light ? 'bg-gold/60' : 'bg-gold-dark/50'}`} />
        {eyebrow}
        {flag && <UaeFlag className="ml-1 h-3 w-6 rounded-[1px]" title="United Arab Emirates" />}
      </p>
      <h2 id={id} className={`type-section mt-5 uppercase ${light ? 'text-ivory' : ''}`}>
        {title}
      </h2>
      {lead && <p className={`type-lead mt-6 max-w-2xl ${light ? 'text-ivory/75' : 'text-ink/75'}`}>{lead}</p>}
    </div>
  );
}

export default function HomePage() {
  const faqs = HOME_FAQ_QUESTIONS.map((q) => GENERAL_FAQS.find((f) => f.question === q)).filter((f): f is (typeof GENERAL_FAQS)[number] => Boolean(f));

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: '/', name: TITLE, description: DESCRIPTION, dateModified: '2026-12-03' }),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        )}
      />

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section id="home" aria-labelledby="hero-title" className="relative isolate -mt-[72px] overflow-hidden bg-navy-950 text-ivory">
        <Image
          src="/images/hero-villa.jpg"
          alt="Sunlit luxury UAE villa living room with an ivory sofa, champagne cushions, a cream rug and polished marble floor"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover object-[68%_center] sm:object-[60%_center]"
        />
        {/* Legibility layers: bottom-up on phones, left-to-right on larger screens */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-950/35 md:bg-gradient-to-r md:from-navy-950/92 md:via-navy-950/55 md:to-navy-950/0" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-navy-950/60 to-transparent" />

        <div className="container-page flex min-h-[max(36rem,calc(100svh-2.25rem))] flex-col justify-center pt-[calc(72px+2.25rem)] pb-14 sm:min-h-[max(40rem,calc(100svh-2.5rem))] sm:justify-end sm:pt-[calc(72px+4rem)] sm:pb-28 md:justify-center lg:pb-32 short:pt-[calc(72px+2rem)] short:pb-16">
          {/* Phones: CTAs move directly under the sub-headline (above the fold); the description follows. */}
          <div className="flex max-w-[46rem] flex-col 2xl:max-w-[54rem] min-[2200px]:max-w-[58rem]">
            <p className="flex animate-fade-up flex-wrap items-center gap-x-3 gap-y-2.5 text-[0.68rem] font-semibold tracking-[0.26em] text-gold-light uppercase sm:text-xs sm:tracking-[0.28em]">
              {/* < 640px: flag + UAE on the first line, the three cities on the second */}
              <span className="flex basis-full items-center gap-3 sm:basis-auto">
                <UaeFlag className="h-3 w-6 rounded-[1px]" title="United Arab Emirates" />
                <span>UAE</span>
              </span>
              <span aria-hidden="true" className="hidden text-gold/60 sm:inline">|</span>
              <span>Dubai</span>
              <span aria-hidden="true" className="text-gold/60">|</span>
              <span>Abu Dhabi</span>
              <span aria-hidden="true" className="text-gold/60">|</span>
              <span>Sharjah</span>
            </p>
            <h1 id="hero-title" className="type-hero mt-5 animate-fade-up sm:mt-6 text-ivory uppercase [animation-delay:80ms]">
              Protect what makes your space beautiful.
            </h1>
            <p className="mt-4 animate-fade-up font-display text-[1.4rem] leading-snug text-gold-light italic [animation-delay:160ms] sm:mt-6 sm:text-3xl short:mt-4 short:text-2xl">
              Premium Cleaning &amp; Advanced Surface Protection.
            </p>
            <p className="type-lead mt-6 max-w-xl animate-fade-up text-ivory/80 [animation-delay:220ms] max-sm:order-1 sm:mt-5">
              Specialist care for sofas, mattresses, carpets, curtains, tiles and floors — followed by optional protective treatments that help your interiors
              resist everyday spills. For homes and businesses across Dubai, Abu Dhabi and Sharjah.
            </p>
            <div className="mt-7 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-9 short:mt-7">
              <QuoteLink ctaLocation="hero" className="btn-gold min-h-13 px-7 text-sm tracking-[0.14em] uppercase">
                Get a free quote
              </QuoteLink>
              <SectionLink id="services" className="btn-outline-light min-h-13 px-7 text-sm tracking-[0.14em] uppercase">
                Explore our services
              </SectionLink>
            </div>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="hero"
              className="mt-4 inline-flex min-h-11 animate-fade-up items-center gap-2.5 self-start text-sm text-ivory/80 [animation-delay:360ms] hover:text-gold-light max-sm:order-2 sm:mt-6"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
              <span>
                Or message us on WhatsApp <span className="whitespace-nowrap text-ivory">{BUSINESS.phoneDisplay}</span>
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <SectionLink
          id="about"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.62rem] font-semibold tracking-[0.3em] text-ivory/70 uppercase hover:text-gold-light md:flex [@media(max-height:700px)]:hidden"
        >
          <span>Scroll</span>
          <span aria-hidden="true" className="relative h-12 w-px overflow-hidden bg-ivory/20">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-gold" />
          </span>
          <span className="sr-only">to the next section</span>
        </SectionLink>
      </section>

      {/* ───────────────────────── ABOUT ───────────────────────── */}
      <section id="about" aria-labelledby="about-title" className="section-y bg-ivory">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:sticky lg:top-28 lg:max-w-none">
              <div aria-hidden="true" className="absolute -top-4 -right-4 bottom-10 left-10 border border-gold/50 sm:-top-6 sm:-right-6" />
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src="/images/about-editorial.jpg"
                  alt="Close-up of hands smoothing a freshly cleaned ivory linen cushion on a sofa in soft daylight"
                  fill
                  sizes="(min-width: 1024px) 38vw, (min-width: 640px) 28rem, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="relative mt-5 max-w-xs font-display text-xl leading-snug text-navy-900 italic">“Care begins with understanding the material.”</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionIntro
              index="01"
              eyebrow="About Nano Shield"
              id="about-title"
              title="We believe every surface deserves better care."
              lead="Nano Shield brings a considered, material-first approach to cleaning and protecting the fabrics and surfaces you live with every day — from a family sofa to a kitchen floor."
            />
            <dl className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {ABOUT_POINTS.map((p, i) => (
                <div key={p.title} className={`border-t border-navy-900/12 py-6 ${i === ABOUT_POINTS.length - 1 ? 'sm:col-span-2' : ''}`}>
                  <dt className="flex items-baseline gap-3 font-display text-2xl text-navy-900">
                    <span className="text-base text-gold-dark">{String(i + 1).padStart(2, '0')}</span>
                    {p.title}
                  </dt>
                  <dd className="mt-3 leading-relaxed text-ink/75">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ───────────────────────── SERVICES ───────────────────────── */}
      <section id="services" aria-labelledby="services-title" className="section-y bg-white">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionIntro
              className="lg:col-span-8"
              index="02"
              eyebrow="Our services"
              id="services-title"
              title="One standard of care. Every surface."
              lead="Eight specialist services, each adapted to the material in front of us. Choose a service to see what it involves, the issues it addresses and whether protection is available."
            />
            <p className="text-sm leading-relaxed text-ink/65 lg:col-span-4 lg:pb-2">
              Every quotation is free and confirmed after we understand the item, the material and its condition. Photos sent on WhatsApp help us advise faster.
            </p>
          </div>
          <div className="mt-12 lg:mt-16">
            <ServicesShowcase services={SHOWCASE_SERVICES} />
          </div>
          <p className="mt-12 text-sm text-ink/70">
            Looking for protection only?{' '}
            <Link href="/services/fabric-protection" className="font-medium text-navy-700 underline decoration-gold/60 underline-offset-4 hover:text-gold-dark">
              Read about fabric protection
            </Link>{' '}
            or{' '}
            <Link href="/services" className="font-medium text-navy-700 underline decoration-gold/60 underline-offset-4 hover:text-gold-dark">
              browse every service page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ───────────────────────── BEFORE & AFTER ───────────────────────── */}
      <section id="before-after" aria-labelledby="ba-title" className="section-y bg-sand">
        <div className="container-page">
          <SectionIntro
            index="03"
            eyebrow="Before & after"
            id="ba-title"
            title="See the difference. Feel the care."
            lead="Professional cleaning can transform the appearance of everyday surfaces."
          />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65">
            These comparisons are illustrative demonstrations created to show the kind of change professional cleaning aims for. They are not photographs of
            Nano Shield customer projects, and results always depend on the material, the soiling and its age.
          </p>
          <div className="mt-10 lg:mt-14">
            <BeforeAfterShowcase items={COMPARISONS} />
          </div>
        </div>
      </section>

      {/* ───────────────────────── PROCESS ───────────────────────── */}
      <section id="process" aria-labelledby="process-title" className="section-y relative overflow-hidden bg-navy-900 text-ivory">
        <div className="container-page">
          <SectionIntro
            tone="light"
            index="04"
            eyebrow="Our process"
            id="process-title"
            title="From surface to satisfaction."
            lead="A clear, careful sequence on every visit — so you always know what is happening to your furniture and floors, and why."
          />
          <ol className="relative mt-14 md:mt-20 md:grid md:grid-cols-5 md:gap-5 lg:gap-10">
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-6 w-px bg-gradient-to-b from-gold/70 via-gold/30 to-gold/0 md:hidden" />
            <span aria-hidden="true" className="absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-gold/70 via-gold/35 to-gold/0 md:block" />
            {PROCESS_STEPS.map((s) => {
              const Icon = STEP_ICONS[s.icon];
              return (
                <li key={s.n} className="relative flex gap-6 pb-10 last:pb-0 md:block md:pb-0">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-navy-900 text-gold">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="pt-1 md:mt-7 md:pt-0">
                    <p className="font-display text-4xl leading-none text-gold/80 md:text-3xl lg:text-5xl">{s.n}</p>
                    <h3 className="mt-3 font-sans text-sm font-semibold tracking-[0.24em] text-ivory uppercase lg:text-base">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ivory/70 lg:text-base">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div data-hide-floating className="mt-16 flex flex-col gap-3 border-t border-ivory/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-ivory/75">Not sure which treatment suits your fabric or floor? Send us a photo — we will recommend the right approach.</p>
            <WhatsAppLink ctaLocation="process" variant="outline-light" className="min-h-12 shrink-0 px-6 text-sm">
              Send a photo on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>

      {/* ───────────────────────── WHY CHOOSE ───────────────────────── */}
      <section aria-labelledby="why-title" className="section-y bg-ivory">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          <div className="lg:col-span-5">
            <SectionIntro index="05" eyebrow="Why Nano Shield" id="why-title" title="Details matter. Protection counts." />
            <figure className="relative mt-10 hidden overflow-hidden md:block">
              <div className="relative aspect-[5/4] bg-sand lg:aspect-[4/5]">
                <Image
                  src="/images/fabric-detail.jpg"
                  alt="Macro view of a clean woven upholstery fabric showing tight, even fibres"
                  fill
                  sizes="(min-width: 1024px) 36vw, 90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-navy-950/90 to-transparent p-6 pt-16 font-display text-xl text-ivory italic">
                Every fibre, seam and grout line considered.
              </figcaption>
            </figure>
          </div>
          <ol className="self-center lg:col-span-7">
            {WHY_POINTS.map((p, i) => (
              <li key={p.title} className="group grid grid-cols-[3.25rem_1fr] gap-x-4 border-t border-navy-900/12 py-7 last:border-b sm:grid-cols-[5rem_1fr_1.1fr] sm:gap-x-8 sm:py-8">
                <span aria-hidden="true" className="font-display text-4xl leading-none text-gold-dark/70 transition-colors group-hover:text-gold-dark sm:text-5xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans text-base font-semibold tracking-[0.06em] text-navy-900 uppercase sm:text-lg">{p.title}</h3>
                <p className="col-start-2 mt-2 leading-relaxed text-ink/70 sm:col-start-3 sm:mt-0">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────────────────── COVERAGE ───────────────────────── */}
      <section id="coverage" aria-labelledby="coverage-title" className="section-y relative overflow-hidden bg-navy-950 text-ivory">
        <div className="container-page relative">
          <SectionIntro
            tone="light"
            index="06"
            flag
            eyebrow="UAE coverage"
            id="coverage-title"
            title="One UAE. Three key service regions."
            lead="Our team travels to homes and businesses across Dubai, Abu Dhabi and Sharjah. We work on-site at your property — the map shows the regions we serve, not office locations."
          />
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28">
                <UaeMap className="h-auto w-full" />
                <p className="mt-3 flex items-center gap-2 text-xs text-ivory/50">
                  <UaeFlag className="h-2.5 w-5 rounded-[1px]" /> Map outline: Natural Earth (public domain). Markers indicate service regions.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              {COVERAGE.map((c) => (
                <article key={c.slug} className="border-t border-ivory/12 py-8 first:pt-8 last:border-b">
                  <h3 className="flex items-center gap-3 text-3xl text-ivory sm:text-4xl">
                    <MapPin className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    {c.city}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ivory/75">{c.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-gold-light/90" aria-label={`Services available in ${c.city}`}>
                    {c.categories.map((cat) => (
                      <li key={cat} className="flex items-center gap-4 after:h-1 after:w-1 after:rounded-full after:bg-gold/50 last:after:hidden">
                        {cat}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <QuoteLink city={c.city} ctaLocation={`coverage_${c.slug}`} className="btn-gold min-h-12 px-6 text-sm tracking-[0.08em] uppercase">
                      Get a quote in {c.city}
                    </QuoteLink>
                    <Link href={`/areas/${c.slug}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-ivory/75 underline decoration-gold/50 underline-offset-4 hover:text-gold-light">
                      {c.city} service details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── FAQ (short) ───────────────────────── */}
      <section aria-labelledby="faq-title" className="section-y bg-ivory">
        <div className="container-narrow">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="faq-title" className="text-4xl uppercase sm:text-5xl">
              Questions, answered.
            </h2>
            <Link href="/faq" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-navy-700 underline decoration-gold/60 underline-offset-4 hover:text-gold-dark">
              All frequently asked questions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      {/* ───────────────────────── CONTACT ───────────────────────── */}
      <section id="contact" aria-labelledby="contact-title" className="section-y bg-white">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <div className="lg:col-span-5">
            <SectionIntro
              index="07"
              eyebrow="Contact"
              id="contact-title"
              title="Your space deserves better care."
              lead="Tell us what needs cleaning or protection. Our team will help you find the right solution."
            />
            <div className="mt-10 space-y-6">
              <div>
                <p className="eyebrow">Fastest reply</p>
                <WhatsAppLink ctaLocation="contact_section" className="mt-3 min-h-12 px-6 text-sm">
                  WhatsApp {BUSINESS.phoneDisplay}
                </WhatsAppLink>
              </div>
              <div className="hairline" />
              <div>
                <p className="eyebrow">Call us</p>
                <ul className="mt-3 space-y-1">
                  <li>
                    <PhoneLink ctaLocation="contact_section" className="inline-flex min-h-11 items-center gap-3 text-lg text-navy-900 hover:text-gold-dark" />
                  </li>
                  <li>
                    <PhoneLink ctaLocation="contact_section" secondary className="inline-flex min-h-11 items-center gap-3 text-lg text-navy-900 hover:text-gold-dark" />
                  </li>
                </ul>
              </div>
              <div className="hairline" />
              <div>
                <p className="eyebrow">Email</p>
                <EmailLink ctaLocation="contact_section" className="mt-3 inline-flex min-h-11 items-center gap-3 text-lg text-navy-900 hover:text-gold-dark" />
              </div>
              <div className="hairline" />
              <p className="flex items-start gap-3 text-sm leading-relaxed text-ink/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                Serving Dubai, Abu Dhabi and Sharjah. Quotations are free and without obligation.
              </p>
            </div>
          </div>

          <div id="quote" className="lg:col-span-7">
            <div className="border border-navy-900/10 bg-ivory p-5 sm:p-8 lg:p-10">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-3xl sm:text-4xl">Request a free quotation</h3>
                  <p className="mt-2 text-sm text-ink/65">Fields marked * are required. Photos are optional but help us advise accurately.</p>
                </div>
                <ArrowDown className="mt-2 hidden h-5 w-5 shrink-0 text-gold-dark sm:block" aria-hidden="true" />
              </div>
              <QuoteForm formLocation="home_contact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
