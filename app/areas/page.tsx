import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/schema';
import { AREAS } from '@/lib/content/areas';
import { getService } from '@/lib/content/services';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, PageHero } from '@/components/sections/Sections';
import { WhatsAppLink } from '@/components/ui/ContactLinks';
import { ArrowIcon, PinIcon } from '@/components/ui/Icons';

const TITLE = 'Service Areas: Dubai, Abu Dhabi & Sharjah | Nano Shield';
const DESCRIPTION =
  'Nano Shield provides sofa, mattress, carpet, tile and floor cleaning plus fabric protection across Dubai, Abu Dhabi and Sharjah. See the services available in your city.';
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Service areas', path: '/areas' },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/areas', og: 'areas' });

export default function AreasPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: '/areas', name: TITLE, description: DESCRIPTION, type: 'CollectionPage', hasBreadcrumb: true, dateModified: '2026-12-03' }), breadcrumbSchema(CRUMBS))} />
      <PageHero
        eyebrow="Service areas"
        title="Cleaning and protection across three emirates"
        lead="We visit homes and businesses in Dubai, Abu Dhabi and Sharjah. Choose your city to see the services available and answers to common local questions."
        crumbs={CRUMBS}
        image={{ src: '/images/hero-luxury-living-room.jpg', alt: '' }}
      />
      <section aria-label="Cities we serve" className="container-page py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {AREAS.map((a) => (
            <article key={a.slug} className="card flex flex-col p-7">
              <PinIcon className="h-8 w-8 text-gold-dark" />
              <h2 className="mt-4 text-3xl">{a.city}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{a.intro[0].split('. ')[0]}.</p>
              <h3 className="mt-6 font-sans text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">Services available</h3>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm">
                {a.services.map((s) => {
                  const svc = getService(s.slug);
                  return svc ? (
                    <li key={s.slug}>
                      <Link href={`/services/${svc.slug}`} className="text-navy-800 hover:text-gold-dark">{svc.name}</Link>
                    </li>
                  ) : null;
                })}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/areas/${a.slug}`} className="btn-navy min-h-11 px-5 text-sm">
                  {a.city} services <ArrowIcon />
                </Link>
                <WhatsAppLink ctaLocation="areas_index" context={{ city: a.city }} variant="outline-dark" className="min-h-11 px-4 text-sm">
                  WhatsApp
                </WhatsAppLink>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-sm text-ink/70">
          Based elsewhere in the UAE? Contact us with your location and we will let you know whether we can help.
        </p>
      </section>
      <CtaBand ctaLocation="areas_mid_page" />
    </>
  );
}
