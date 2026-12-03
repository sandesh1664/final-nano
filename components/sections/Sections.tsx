import Image from 'next/image';
import Link from 'next/link';
import type { Faq, Service } from '@/lib/content/services';
import type { Crumb } from '@/lib/schema';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { PhoneLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { ArrowIcon, CheckIcon } from '@/components/ui/Icons';
import type { WhatsAppContext } from '@/lib/whatsapp';

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  crumbs: Crumb[];
  image?: { src: string; alt: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-ivory">
      {image && (
        <Image src={image.src} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-25" />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-900/95 to-navy-900/70" aria-hidden="true" />
      <div className="container-page py-14 sm:py-20">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow-light mt-8">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/80">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lead, id, align = 'left' }: { eyebrow?: string; title: string; lead?: string; id?: string; align?: 'left' | 'center' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-3 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-ink/75">{lead}</p>}
    </div>
  );
}

export function ServiceCard({ service, headingLevel = 'h3', city }: { service: Service; headingLevel?: 'h2' | 'h3'; city?: string }) {
  const H = headingLevel;
  return (
    <article className="card group relative flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <H className="text-2xl">
          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            {service.name}
          </Link>
        </H>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{service.summary}</p>
        <div className="relative z-10 mt-5 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
            Learn more <ArrowIcon />
          </span>
          <WhatsAppLink
            ctaLocation="service_card"
            context={{ service: service.phrase, city, serviceSlug: service.slug }}
            variant="outline-dark"
            className="ml-auto min-h-10 px-4 text-xs"
          >
            Ask on WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}

export function CtaBand({
  title = 'Ready for a fresher, better-protected home?',
  text = 'Tell us what needs cleaning and where you are. We will reply with a free, no-obligation quotation.',
  context,
  ctaLocation = 'mid_page',
}: {
  title?: string;
  text?: string;
  context?: WhatsAppContext & { serviceSlug?: string };
  ctaLocation?: string;
}) {
  return (
    <section aria-label="Request a quotation" className="relative overflow-hidden bg-navy-900 text-ivory">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="container-page relative flex flex-col items-start gap-8 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl text-ivory sm:text-4xl">{title}</h2>
          <p className="mt-3 text-ivory/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <WhatsAppLink ctaLocation={ctaLocation} context={context} className="min-h-12 px-6 text-sm">
            Get a quote on WhatsApp
          </WhatsAppLink>
          <Link href="/#quote" className="btn-gold min-h-12 px-6 text-sm">
            Use the quote form
          </Link>
          <PhoneLink ctaLocation={ctaLocation} className="btn-outline-light min-h-12 px-5 text-sm" label="Call us" />
        </div>
      </div>
    </section>
  );
}

export function FaqList({ faqs, headingLevel = 'h3' }: { faqs: (Faq & { links?: { href: string; label: string }[] })[]; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <div className="divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10 bg-white">
      {faqs.map((f) => (
        <details key={f.question} className="group p-5 sm:p-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
            <H className="font-sans text-base font-semibold text-navy-900 sm:text-lg">{f.question}</H>
            <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-dark transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-ink/80">{f.answer}</p>
          {f.links && (
            <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
              {f.links.map((l) => (
                <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center font-medium text-navy-700 underline decoration-gold underline-offset-4 hover:text-gold-dark">
                  {l.label}
                </Link>
              ))}
            </p>
          )}
        </details>
      ))}
    </div>
  );
}

export function CheckList({ items, tone = 'dark' }: { items: string[]; tone?: 'dark' | 'light' }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <CheckIcon className={`mt-0.5 h-5 w-5 shrink-0 ${tone === 'dark' ? 'text-gold-dark' : 'text-gold'}`} />
          <span className={tone === 'dark' ? 'text-ink/85' : 'text-ivory/85'}>{i}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Customer reviews. Intentionally renders nothing until REAL, verifiable
 * reviews are added (with the customer's permission). Never add invented reviews.
 */
export type Review = { author: string; city: string; text: string; source: string; date: string };
export const REVIEWS: Review[] = [];

export function Reviews() {
  if (REVIEWS.length === 0) return null;
  return (
    <section aria-labelledby="reviews-heading" className="container-page py-20">
      <SectionHeading id="reviews-heading" eyebrow="Customer feedback" title="What our customers say" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {REVIEWS.map((r) => (
          <figure key={r.author + r.date} className="card p-6">
            <blockquote className="leading-relaxed text-ink/85">“{r.text}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-navy-900">
              {r.author}, {r.city} <span className="font-normal text-ink/60">· {r.source}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
