import { buildMetadata } from '@/lib/seo';
import { BUSINESS } from '@/lib/site-config';
import { BUSINESS_ID, breadcrumbSchema, graph, webPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/sections/Sections';
import { EmailLink, PhoneLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { PinIcon } from '@/components/ui/Icons';
import Link from 'next/link';

const TITLE = 'Contact Nano Shield | Get a Free Cleaning Quote UAE';
const DESCRIPTION =
  'Request a free, no-obligation cleaning quote from Nano Shield in Dubai, Abu Dhabi or Sharjah. Contact us on WhatsApp, by phone, email or the quote form.';
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/contact', og: 'contact' });

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: '/contact', name: TITLE, description: DESCRIPTION, type: 'ContactPage', hasBreadcrumb: true, dateModified: '2026-12-03', about: { '@id': BUSINESS_ID } }), breadcrumbSchema(CRUMBS))} />
      <PageHero
        eyebrow="Contact"
        title="Get a free cleaning quotation"
        lead="Message us on WhatsApp, call, email or use the form below. Tell us what needs cleaning and where — we will reply with a clear, no-obligation quotation."
        crumbs={CRUMBS}
      >
        <WhatsAppLink ctaLocation="contact_hero" className="min-h-12 px-6 text-sm">WhatsApp us now</WhatsAppLink>
        <PhoneLink ctaLocation="contact_hero" className="btn-outline-light min-h-12 px-6 text-sm" />
      </PageHero>

      <section id="quote" aria-labelledby="contact-options" className="container-page grid scroll-mt-24 gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 id="contact-options" className="text-3xl sm:text-4xl">Ways to reach us</h2>
          <dl className="mt-8 space-y-6">
            <div className="card p-5">
              <dt className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">WhatsApp</dt>
              <dd className="mt-2">
                <WhatsAppLink ctaLocation="contact_page" variant="outline-dark" className="min-h-11 px-5 text-sm">{BUSINESS.phoneDisplay}</WhatsAppLink>
              </dd>
            </div>
            <div className="card p-5">
              <dt className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">Phone</dt>
              <dd className="mt-2"><PhoneLink ctaLocation="contact_page" className="inline-flex items-center gap-2 text-lg font-semibold text-navy-900 hover:text-gold-dark" /></dd>
            </div>
            <div className="card p-5">
              <dt className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">Email</dt>
              <dd className="mt-2"><EmailLink ctaLocation="contact_page" className="inline-flex items-center gap-2 font-semibold break-all text-navy-900 hover:text-gold-dark" /></dd>
            </div>
            <div className="card p-5">
              <dt className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">Service areas</dt>
              <dd className="mt-2 flex items-start gap-2 text-ink/85">
                <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                <span>
                  Mobile service across <Link href="/areas/dubai" className="underline decoration-gold underline-offset-4">Dubai</Link>,{' '}
                  <Link href="/areas/abu-dhabi" className="underline decoration-gold underline-offset-4">Abu Dhabi</Link> and{' '}
                  <Link href="/areas/sharjah" className="underline decoration-gold underline-offset-4">Sharjah</Link>.
                </span>
              </dd>
            </div>
            {BUSINESS.address && (
              <div className="card p-5">
                <dt className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">Address</dt>
                <dd className="mt-2">
                  <address className="not-italic text-ink/85">
                    {BUSINESS.address.streetAddress}, {BUSINESS.address.addressLocality}, {BUSINESS.address.addressRegion}, United Arab Emirates
                  </address>
                </dd>
              </div>
            )}
          </dl>
          <div className="mt-8 rounded-2xl bg-sand p-6 text-sm leading-relaxed text-ink/80">
            <h3 className="font-sans text-base font-semibold text-navy-900">To help us prepare an accurate quote, include:</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>The items or surfaces to be cleaned and their approximate size</li>
              <li>The material, if known (e.g. velvet, wool, porcelain)</li>
              <li>Your city and community</li>
              <li>Optional photos of stains or problem areas</li>
            </ul>
          </div>
        </div>
        <QuoteForm formLocation="contact_page" />
      </section>
    </>
  );
}
