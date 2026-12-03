import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from '@/lib/schema';
import { GENERAL_FAQS } from '@/lib/content/faqs';
import { SERVICES } from '@/lib/content/services';
import { AREAS } from '@/lib/content/areas';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, FaqList, PageHero } from '@/components/sections/Sections';

const TITLE = 'Cleaning & Fabric Protection FAQs | Nano Shield UAE';
const DESCRIPTION =
  'Answers to common questions about Nano Shield sofa, mattress, carpet and tile cleaning, fabric protection, service areas in Dubai, Abu Dhabi and Sharjah, and how to book.';
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'FAQ', path: '/faq' },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/faq', og: 'faq' });

export default function FaqPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: '/faq', name: TITLE, description: DESCRIPTION, hasBreadcrumb: true, dateModified: '2026-12-03' }), breadcrumbSchema(CRUMBS), faqSchema(GENERAL_FAQS, '/faq'))} />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        lead="Straightforward answers about our services, where we work and how to request a quotation. Can’t find what you need? Ask us on WhatsApp."
        crumbs={CRUMBS}
      />
      <section aria-labelledby="general-faq" className="container-page grid gap-12 py-20 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h2 id="general-faq" className="text-3xl sm:text-4xl">General questions</h2>
          <div className="mt-8">
            <FaqList faqs={GENERAL_FAQS} />
          </div>
        </div>
        <aside aria-label="More answers" className="space-y-8">
          <div className="card p-6">
            <h2 className="text-2xl">Service-specific FAQs</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}#faq-heading`} className="text-navy-800 underline decoration-gold/60 underline-offset-4 hover:text-gold-dark">
                    {s.name} questions
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="text-2xl">Local FAQs</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}#faq-heading`} className="text-navy-800 underline decoration-gold/60 underline-offset-4 hover:text-gold-dark">
                    Questions about {a.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
      <CtaBand ctaLocation="faq_mid_page" title="Still have a question?" text="Message us on WhatsApp or send the quote form — we are happy to help." />
    </>
  );
}
