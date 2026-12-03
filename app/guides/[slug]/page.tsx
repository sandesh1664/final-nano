import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { articleSchema, breadcrumbSchema, graph, webPageSchema } from '@/lib/schema';
import { GUIDES, getGuide } from '@/lib/content/guides';
import { getService } from '@/lib/content/services';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { CtaBand } from '@/components/sections/Sections';
import { WhatsAppLink } from '@/components/ui/ContactLinks';
import { ArrowIcon } from '@/components/ui/Icons';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    og: 'guides',
    type: 'article',
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  });
}

const DATE = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'Asia/Dubai' });

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: guide.title, path },
  ];
  const services = guide.relatedServices.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const more = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={graph(webPageSchema({ path, name: guide.metaTitle, description: guide.metaDescription, hasBreadcrumb: true, dateModified: guide.updatedAt }), breadcrumbSchema(crumbs), articleSchema(guide))} />
      <article>
        <header className="bg-navy-900 text-ivory">
          <div className="container-page max-w-4xl py-14 sm:py-20">
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow-light mt-8">Care guide</p>
            <h1 className="mt-3 text-4xl leading-tight text-ivory sm:text-5xl">{guide.title}</h1>
            <p className="mt-5 text-lg text-ivory/80">{guide.excerpt}</p>
            <p className="mt-6 text-sm text-ivory/60">
              By Nano Shield Fabric Glow · <time dateTime={guide.updatedAt}>Updated {DATE.format(new Date(guide.updatedAt))}</time>
            </p>
          </div>
        </header>
        <div className="container-page max-w-4xl">
          <div className="relative -mt-2 aspect-[16/8] overflow-hidden rounded-b-3xl shadow-lg">
            <Image src={guide.image.src} alt={guide.image.alt} fill priority sizes="(min-width: 896px) 896px, 100vw" className="object-cover" />
          </div>
          <div className="prose-nsfg py-12">
            {guide.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <aside aria-labelledby="related-services" className="mt-12 rounded-2xl border border-gold/40 bg-white p-6">
              <h2 id="related-services" className="!mt-0 !text-2xl">Need a hand?</h2>
              <p>Nano Shield can help with the services mentioned in this guide:</p>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`}>{s.name}</Link> — {s.summary}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <WhatsAppLink ctaLocation="guide_article" context={{ service: services[0]?.phrase, serviceSlug: services[0]?.slug }} className="min-h-12 px-6 text-sm !text-white !no-underline">
                  Ask us on WhatsApp
                </WhatsAppLink>
              </div>
            </aside>
          </div>
        </div>
      </article>
      <section aria-labelledby="more-guides" className="bg-sand">
        <div className="container-page max-w-4xl py-16">
          <h2 id="more-guides" className="text-3xl">More care guides</h2>
          <ul className="mt-6 grid gap-4">
            {more.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="card flex items-center justify-between gap-4 p-5 hover:border-gold">
                  <span className="font-semibold text-navy-900">{g.title}</span>
                  <ArrowIcon className="h-5 w-5 shrink-0 text-gold-dark" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand ctaLocation="guide_mid_page" context={{ service: services[0]?.phrase, serviceSlug: services[0]?.slug }} />
    </>
  );
}
