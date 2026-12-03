'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { MAIN_NAV, QUOTE_HREF } from '@/lib/routes';
import { BUSINESS, CONTACT_LINKS } from '@/lib/site-config';
import { whatsappUrl } from '@/lib/whatsapp';
import { onSectionLinkClick } from '@/lib/ui/scroll';
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { LogoMark } from '@/components/ui/Logo';
import { UaeFlag } from '@/components/ui/UaeFlag';

/** Full-screen navigation for mobile and tablet (below 1280px). */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.documentElement.dataset.menuOpen = 'true';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      // Keep Tab focus inside the dialog.
      if (e.key === 'Tab' && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button');
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      delete document.documentElement.dataset.menuOpen;
    };
  }, [open]);

  function close(restoreFocus = true) {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => buttonRef.current?.focus());
  }

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-gold"
      >
        <span className="sr-only">Open menu</span>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" d="M4 8h16M8 16h12" />
        </svg>
      </button>
      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-navy-950 text-ivory"
        >
          <div className="container-page flex h-[72px] shrink-0 items-center justify-between">
            <span className="flex items-center gap-3">
              <LogoMark className="h-10 w-auto" tone="gold" />
              <span className="font-display text-xl tracking-[0.14em]">NANO SHIELD</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => close()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 hover:border-gold"
            >
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="hairline" />
          <nav aria-label="Mobile" className="container-page flex-1 pt-4 pb-6">
            <ol className="grid gap-x-10 sm:grid-cols-2">
              {MAIN_NAV.map((item, i) => (
                <li key={item.id} className="border-b border-ivory/10">
                  <a
                    href={item.href}
                    onClick={(e) => onSectionLinkClick(e, item.id, () => close(false))}
                    className="flex min-h-14 items-baseline gap-4 py-3 font-display text-[1.9rem] leading-none transition-colors hover:text-gold-light"
                  >
                    <span className="w-6 font-sans text-xs tracking-[0.2em] text-gold">{String(i + 1).padStart(2, '0')}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="container-page grid shrink-0 gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:grid-cols-3">
            <a
              href={QUOTE_HREF}
              onClick={(e) => onSectionLinkClick(e, 'quote', () => close(false))}
              className="btn-gold min-h-12 text-sm tracking-[0.12em] uppercase"
            >
              Get a free quote
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp min-h-12 text-sm" data-cta-location="mobile_menu">
              <WhatsAppIcon /> WhatsApp {BUSINESS.phoneDisplay}
            </a>
            <a href={CONTACT_LINKS.tel} className="btn-outline-light min-h-12 text-sm" data-cta-location="mobile_menu">
              <PhoneIcon className="h-4 w-4" /> Call {BUSINESS.phoneDisplay}
            </a>
            <p className="flex items-center justify-center gap-2 pt-2 text-[0.68rem] tracking-[0.22em] text-ivory/60 uppercase sm:col-span-3">
              <UaeFlag className="h-2.5 w-5" /> Dubai · Abu Dhabi · Sharjah
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
