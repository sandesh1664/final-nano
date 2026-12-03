import Image from 'next/image';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site-config';
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/schema';
import { GUIDES } from '@/lib/content/guides';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, PageHero } from '@/components/sections/Sections';

const TITLE = 'Fabric, Carpet & Tile Care Guides | Nano Shield';
const DESCRIPTION =
  'Practical Nano Shield guides to caring for fabric sofas, mattresses, carpets and kitchen tiles in UAE homes, plus cleaning vs fabric protection explained.';
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/guides', og: 'guides' });

const DATE = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'Asia/Dubai' });

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/guides',
            name: TITLE,
            description: DESCRIPTION,
            type: 'CollectionPage',
            hasBreadcrumb: true,
            dateModified: '2026-12-03',
            extra: { mainEntity: { '@type': 'ItemList', itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/guides/${g.slug}`), name: g.title })) } },
          }),
          breadcrumbSchema(CRUMBS),
        )}
      />
      <PageHero eyebrow="Care guides" title="Helpful guides for a well-kept home" lead="Simple, practical advice for looking after fabrics, carpets, mattresses and tiles between professional cleans." crumbs={CRUMBS} />
      <section aria-label="All guides" className="container-page py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <article key={g.slug} className="card group relative flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9]">
                <Image src={g.image.src} alt={g.image.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl">
                  <Link href={`/guides/${g.slug}`} className="after:absolute after:inset-0">{g.title}</Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{g.excerpt}</p>
                <p className="mt-4 text-xs text-ink/55">
                  <time dateTime={g.updatedAt}>Updated {DATE.format(new Date(g.updatedAt))}</time>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand ctaLocation="guides_mid_page" />
    </>
  );
}
