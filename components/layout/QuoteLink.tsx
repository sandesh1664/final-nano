'use client';

import { onSectionLinkClick } from '@/lib/ui/scroll';

/**
 * Link to the quotation form (/#quote). On the homepage it smooth-scrolls; optional
 * data-prefill-* attributes preselect the service / city in the form.
 */
export function QuoteLink({
  href = '/#quote',
  className,
  children,
  service,
  city,
  ctaLocation,
  onNavigate,
}: {
  href?: string;
  className?: string;
  children: React.ReactNode;
  service?: string;
  city?: string;
  ctaLocation?: string;
  onNavigate?: () => void;
}) {
  const id = href.split('#')[1] || 'quote';
  return (
    <a
      href={href}
      className={className}
      data-prefill-service={service}
      data-prefill-city={city}
      data-quote-cta={ctaLocation}
      onClick={(e) => {
        if (service || city) window.dispatchEvent(new CustomEvent('nsfg:prefill', { detail: { service, city } }));
        onSectionLinkClick(e, id, onNavigate);
      }}
    >
      {children}
    </a>
  );
}
