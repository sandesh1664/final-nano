'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { MAIN_NAV } from '@/lib/routes';
import { BUSINESS, CONTACT_LINKS } from '@/lib/site-config';
import { whatsappUrl } from '@/lib/whatsapp';
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/Icons';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory"
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          {open ? <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        <div id="mobile-menu" ref={panelRef} className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-navy-950 px-6 pt-6 pb-28">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-ivory/10">
              <li>
                <Link href="/" className="block py-4 font-display text-2xl text-ivory">
                  Home
                </Link>
              </li>
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-4 font-display text-2xl text-ivory" aria-current={pathname === item.href ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3">
            <Link href="/contact#quote" className="btn-gold min-h-12 text-base">
              Request a free quote
            </Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp min-h-12 text-base" data-cta-location="mobile_menu">
              <WhatsAppIcon /> WhatsApp us
            </a>
            <a href={CONTACT_LINKS.tel} className="btn-outline-light min-h-12 text-base" data-cta-location="mobile_menu">
              <PhoneIcon className="h-4 w-4" /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
