'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Armchair, BedDouble, Blinds, ChefHat, ChevronDown, Grid3x3, ShieldCheck, Sofa, SquareStack, type LucideIcon } from 'lucide-react';
import type { ShowcaseService } from '@/lib/content/home';
import { whatsappUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics/client';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { QuoteLink } from '@/components/layout/QuoteLink';

const ICONS: Record<ShowcaseService['icon'], LucideIcon> = {
  sofa: Sofa,
  bed: BedDouble,
  rug: SquareStack,
  curtains: Blinds,
  grid: Grid3x3,
  chef: ChefHat,
  chair: Armchair,
  shield: ShieldCheck,
};

/**
 * One DOM, two layouts:
 *  - < lg: an image-led accordion (thumbnail + name; the open item reveals the full detail).
 *  - ≥ lg: a numbered index on the left and a large editorial detail panel on the right.
 * Every service's copy is server-rendered (inactive panels use `hidden`), so nothing is
 * duplicated and all text remains in the HTML.
 */
export function ServicesShowcase({ services }: { services: ShowcaseService[] }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // Mobile allows collapsing every item; the desktop layout always needs one open panel.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => mq.matches && setActive((a) => (a < 0 ? 0 : a));
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  function open(i: number) {
    setActive(i);
    if (i < 0) return;
    trackEvent('service_view', { service_name: services[i].slug, button_location: 'services_showcase' });
    // On small screens keep the tapped heading in view after the previous panel collapses.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => {
        const el = buttons.current[i];
        if (el && el.getBoundingClientRect().top < 80) el.scrollIntoView({ block: 'start', behavior: 'auto' });
      });
    }
  }

  return (
    <ul className="border-t border-navy-900/12 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12 lg:border-t-0 xl:gap-x-16">
      {services.map((s, i) => {
        const Icon = ICONS[s.icon];
        const isOpen = i === active;
        return (
          <li key={s.slug} className="border-b border-navy-900/12 lg:contents">
            <h3 className="lg:col-start-1 lg:[grid-row:var(--r)]" style={{ '--r': i + 1 } as React.CSSProperties}>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                id={`svc-btn-${s.slug}`}
                aria-expanded={isOpen}
                aria-controls={`svc-panel-${s.slug}`}
                onClick={() => open(isOpen && window.matchMedia('(max-width: 1023px)').matches ? -1 : i)}
                className={`group flex w-full items-center gap-4 py-4 text-left transition-colors sm:gap-5 lg:border-b lg:border-navy-900/12 lg:py-[1.1rem] ${
                  i === 0 ? 'lg:border-t' : ''
                } ${isOpen ? 'text-navy-900' : 'text-navy-900/75 hover:text-navy-900'}`}
              >
                {/* Thumbnail (mobile / tablet only) */}
                <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-sm bg-sand sm:h-20 sm:w-28 lg:hidden">
                  <Image src={s.image.src} alt="" fill sizes="112px" className="object-cover" />
                </span>
                <span className="hidden w-8 shrink-0 font-display text-lg text-gold-dark lg:block">{s.index}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[1.35rem] leading-tight sm:text-2xl lg:text-[1.55rem] xl:text-[1.7rem]">
                    <span className="mr-2 text-base text-gold-dark lg:hidden">{s.index}</span>
                    {s.name}
                  </span>
                  <span className="mt-1 block text-sm text-ink/60">{s.short}</span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-gold-dark transition-transform duration-300 lg:-rotate-90 ${isOpen ? 'rotate-180 lg:-rotate-90' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}
                />
              </button>
            </h3>

            <div
              id={`svc-panel-${s.slug}`}
              role="region"
              aria-labelledby={`svc-btn-${s.slug}`}
              hidden={!isOpen}
              className="pb-8 lg:col-start-2 lg:row-start-1 lg:row-span-8 lg:pb-0"
            >
              <article className="lg:sticky lg:top-28">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand lg:aspect-[16/10]">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 1536px) 820px, (min-width: 1024px) 56vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 flex items-center gap-3 bg-navy-950/85 px-4 py-3 text-ivory backdrop-blur-sm sm:px-5">
                    <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.2em] uppercase">{s.protection.available ? 'Protection available' : 'Cleaning service'}</span>
                  </div>
                </div>

                <div className="mt-6 lg:mt-8">
                  <p className="hidden font-display text-3xl text-navy-900 lg:block xl:text-4xl">{s.name}</p>
                  <p className="leading-relaxed text-ink/80 lg:mt-3">{s.involves}</p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-8">
                    <div>
                      <p className="eyebrow">Typical issues</p>
                      <ul className="mt-3 space-y-2 text-sm text-ink/80">
                        {s.issues.map((issue) => (
                          <li key={issue} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-gold-dark" />
                            {issue}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="eyebrow">Method overview</p>
                      <p className="mt-3 text-sm leading-relaxed text-ink/80">{s.method}</p>
                    </div>
                  </div>

                  <p className="mt-6 flex gap-3 border-l-2 border-gold bg-white/60 py-3 pr-3 pl-4 text-sm leading-relaxed text-ink/80">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-navy-900">Protection: </strong>
                      {s.protection.text}
                    </span>
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <QuoteLink service={s.slug} ctaLocation="services_showcase" className="btn-navy min-h-12 px-6 text-sm tracking-[0.08em] uppercase">
                      Get a quote for {shortName(s.name)}
                    </QuoteLink>
                    <a
                      href={whatsappUrl({ service: s.name.toLowerCase() })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-dark min-h-12 px-6 text-sm"
                      data-cta-location="services_showcase"
                      data-service={s.slug}
                    >
                      <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                      <span className="sr-only"> about {s.name} (opens in a new tab)</span>
                    </a>
                    <Link href={`/services/${s.slug}`} className="min-h-11 content-center text-sm font-medium text-navy-700 underline decoration-gold/60 underline-offset-4 hover:text-gold-dark sm:ml-2">
                      Full service details<span className="sr-only">: {s.name}</span>
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function shortName(name: string) {
  return name
    .replace(/ Cleaning$/, '')
    .replace(' & Surface Protection', '')
    .replace(' & Upholstery', '')
    .toLowerCase();
}
