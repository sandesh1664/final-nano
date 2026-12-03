'use client';

import { useRef, useState } from 'react';
import { Info } from 'lucide-react';
import type { Comparison } from '@/lib/content/home';
import { whatsappUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics/client';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { QuoteLink } from '@/components/layout/QuoteLink';
import { CompareSlider } from './CompareSlider';

export function BeforeAfterShowcase({ items }: { items: Comparison[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[active];

  function select(i: number, focus = false) {
    const next = (i + items.length) % items.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
    trackEvent('service_view', { service_name: items[next].serviceSlug, button_location: 'before_after_tabs' });
  }

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') (e.preventDefault(), select(i + 1, true));
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') (e.preventDefault(), select(i - 1, true));
    if (e.key === 'Home') (e.preventDefault(), select(0, true));
    if (e.key === 'End') (e.preventDefault(), select(items.length - 1, true));
  }

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label="Choose a surface to compare" className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
          {items.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`ba-tab-${c.id}`}
              aria-selected={i === active}
              aria-controls="ba-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors sm:px-5 ${
                i === active ? 'border-navy-900 bg-navy-900 text-ivory' : 'border-navy-900/20 text-navy-900 hover:border-gold-dark hover:text-gold-dark'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div id="ba-panel" role="tabpanel" aria-labelledby={`ba-tab-${item.id}`} className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-center lg:gap-12 2xl:gap-16">
        <figure className="lg:col-span-8">
          <div className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-2 hidden border border-gold/40 sm:block lg:-inset-3" />
            <CompareSlider key={item.id} before={item.before} after={item.after} title={item.title} />
          </div>
          <figcaption className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink/65">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" aria-hidden="true" />
            <span>
              Illustrative demonstration images, not Nano Shield customer results. Drag the gold handle, tap the image or use the arrow keys to compare.
            </span>
          </figcaption>
        </figure>

        <div className="lg:col-span-4" aria-live="polite">
          <p className="eyebrow">{String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</p>
          <h3 className="mt-3 text-3xl uppercase sm:text-4xl">{item.title}</h3>
          <div aria-hidden="true" className="gold-rule mt-5" />
          <p className="mt-5 leading-relaxed text-ink/80">{item.text}</p>
          {item.note && <p className="mt-4 border-l-2 border-gold pl-4 text-sm leading-relaxed text-ink/70">{item.note}</p>}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <QuoteLink service={item.serviceSlug} ctaLocation="before_after" className="btn-navy min-h-12 px-6 text-sm tracking-[0.08em] uppercase">
              Request a quote
            </QuoteLink>
            <a
              href={whatsappUrl({ service: item.title.toLowerCase() })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark min-h-12 px-6 text-sm"
              data-cta-location="before_after"
              data-service={item.serviceSlug}
            >
              <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
