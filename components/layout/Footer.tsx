import Link from 'next/link';
import { BUSINESS } from '@/lib/site-config';
import { MAIN_NAV, QUOTE_HREF } from '@/lib/routes';
import { SHOWCASE_SERVICES, COVERAGE } from '@/lib/content/home';
import { TRACKING } from '@/lib/analytics/config';
import { Logo } from '@/components/ui/Logo';
import { UaeFlag } from '@/components/ui/UaeFlag';
import { EmailLink, PhoneLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { CookiePreferencesButton } from '@/components/analytics/TrackView';
import { SectionLink } from '@/components/home/SectionLink';
import { QuoteLink } from '@/components/layout/QuoteLink';

const heading = 'font-sans text-[0.7rem] font-semibold tracking-[0.24em] text-gold uppercase';
const link = 'inline-flex min-h-9 items-center hover:text-gold-light';

/** Verified social profiles only — add URLs to BUSINESS.sameAs once confirmed. */
function socialLabel(url: string) {
  const host = new URL(url).hostname.replace(/^www\./, '');
  return host.split('.')[0].replace(/^./, (c) => c.toUpperCase());
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-hide-floating className="bg-navy-950 text-ivory/75">
      <div className="hairline" />
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="md:col-span-2 lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-7 max-w-sm font-display text-2xl leading-snug text-ivory uppercase">Premium surface care &amp; protection across the UAE.</p>
            <div className="mt-7 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
              <WhatsAppLink ctaLocation="footer" className="min-h-12 px-6 text-sm">
                WhatsApp us
              </WhatsAppLink>
              <QuoteLink href={QUOTE_HREF} ctaLocation="footer" className="btn-outline-light min-h-12 px-6 text-sm">
                Get a free quote
              </QuoteLink>
            </div>
          </div>

          <nav aria-labelledby="footer-explore" className="lg:col-span-2">
            <h2 id="footer-explore" className={heading}>
              Explore
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              {MAIN_NAV.map((n) => (
                <li key={n.id}>
                  <SectionLink id={n.id} className={link}>
                    {n.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className={heading}>
              Services
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              {SHOWCASE_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={link}>
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/fabric-protection" className={link}>
                  Fabric Protection
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={heading}>Contact</h2>
            <ul className="mt-4 space-y-1 text-sm">
              <li>
                <PhoneLink ctaLocation="footer" className={`${link} gap-2.5`} />
              </li>
              <li>
                <PhoneLink ctaLocation="footer" secondary className={`${link} gap-2.5`} />
              </li>
              <li>
                <EmailLink ctaLocation="footer" className={`${link} gap-2.5`} />
              </li>
              <li>
                <EmailLink ctaLocation="footer" secondary className={`${link} gap-2.5`} />
              </li>
            </ul>

            <h2 className={`${heading} mt-8`}>Service regions</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {COVERAGE.map((c) => (
                <li key={c.slug}>
                  <Link href={`/areas/${c.slug}`} className={link}>
                    {c.city}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-2 text-xs text-ivory/50">
              <UaeFlag className="h-2.5 w-5 rounded-[1px]" /> United Arab Emirates — on-site service, no walk-in branches.
            </p>

            {BUSINESS.sameAs.length > 0 && (
              <>
                <h2 className={`${heading} mt-8`}>Follow</h2>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {BUSINESS.sameAs.map((url) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer me" className={link}>
                        {socialLabel(url)}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-ivory/10 pt-8 text-sm">
          <Link href="/guides" className={link}>
            Care guides
          </Link>
          <Link href="/faq" className={link}>
            FAQ
          </Link>
          <Link href="/areas" className={link}>
            Service areas
          </Link>
          <Link href="/services" className={link}>
            All services
          </Link>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-3 py-6 pb-8 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="hover:text-ivory">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/cookie-policy" className="hover:text-ivory">
                Cookie policy
              </Link>
            </li>
            {TRACKING.mode !== 'none' && (
              <li>
                <CookiePreferencesButton className="hover:text-ivory" />
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
