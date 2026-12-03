import Link from 'next/link';
import { BUSINESS } from '@/lib/site-config';
import { SERVICES } from '@/lib/content/services';
import { AREAS } from '@/lib/content/areas';
import { TRACKING } from '@/lib/analytics/config';
import { Logo } from '@/components/ui/Logo';
import { EmailLink, PhoneLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { CookiePreferencesButton } from '@/components/analytics/TrackView';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 pb-24 text-ivory/80 lg:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Professional sofa, mattress, carpet, tile and floor cleaning with fabric and surface protection for homes and businesses in Dubai, Abu Dhabi and
            Sharjah.
          </p>
          <WhatsAppLink ctaLocation="footer" className="mt-6 min-h-12 px-6 text-sm">
            Chat on WhatsApp
          </WhatsAppLink>
        </div>

        <nav aria-labelledby="footer-services" className="lg:col-span-3">
          <h2 id="footer-services" className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Services
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-gold-light">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company" className="lg:col-span-2">
          <h2 id="footer-company" className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Company
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-gold-light">About us</Link></li>
            <li><Link href="/areas" className="hover:text-gold-light">Service areas</Link></li>
            {AREAS.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="hover:text-gold-light">
                  Cleaning in {a.city}
                </Link>
              </li>
            ))}
            <li><Link href="/guides" className="hover:text-gold-light">Care guides</Link></li>
            <li><Link href="/faq" className="hover:text-gold-light">FAQ</Link></li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><PhoneLink ctaLocation="footer" className="inline-flex items-center gap-2 hover:text-gold-light" /></li>
            <li><EmailLink ctaLocation="footer" className="inline-flex items-center gap-2 break-all hover:text-gold-light" /></li>
            <li>Serving Dubai, Abu Dhabi &amp; Sharjah</li>
            {BUSINESS.address && (
              <li>
                <address className="not-italic">
                  {BUSINESS.address.streetAddress}, {BUSINESS.address.addressLocality}, {BUSINESS.address.addressRegion}, United Arab Emirates
                </address>
              </li>
            )}
          </ul>
          <Link href="/contact#quote" className="btn-gold mt-6 min-h-12 px-6 text-sm">
            Request a free quote
          </Link>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {BUSINESS.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-ivory">Privacy policy</Link></li>
            <li><Link href="/cookie-policy" className="hover:text-ivory">Cookie policy</Link></li>
            {TRACKING.mode !== 'none' && (
              <li><CookiePreferencesButton className="hover:text-ivory" /></li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
