import { BUSINESS, CONTACT_LINKS } from '@/lib/site-config';
import { whatsappUrl, type WhatsAppContext } from '@/lib/whatsapp';
import { MailIcon, PhoneIcon, WhatsAppIcon } from './Icons';

type CtaProps = {
  /** Where the button sits — sent to analytics as button_location. */
  ctaLocation: string;
  context?: WhatsAppContext & { serviceSlug?: string; citySlug?: string };
  className?: string;
  children?: React.ReactNode;
  variant?: 'solid' | 'outline-light' | 'outline-dark';
};

/** WhatsApp click-to-chat link with a contextual, URL-encoded prefilled message. */
export function WhatsAppLink({ ctaLocation, context, className, children, variant = 'solid' }: CtaProps) {
  const base = variant === 'solid' ? 'btn-whatsapp' : variant === 'outline-light' ? 'btn-outline-light' : 'btn-outline-dark';
  return (
    <a
      href={whatsappUrl(context)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${className ?? 'min-h-12 px-6 text-sm'}`}
      data-cta-location={ctaLocation}
      data-service={context?.serviceSlug}
      data-location={context?.city}
    >
      <WhatsAppIcon />
      {children ?? 'WhatsApp us'}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

export function PhoneLink({ ctaLocation, className, label }: { ctaLocation: string; className?: string; label?: string }) {
  return (
    <a href={CONTACT_LINKS.tel} className={className} data-cta-location={ctaLocation}>
      <PhoneIcon className="h-4 w-4" />
      <span>{label ?? BUSINESS.phoneDisplay}</span>
    </a>
  );
}

export function EmailLink({ ctaLocation, className }: { ctaLocation: string; className?: string }) {
  return (
    <a href={CONTACT_LINKS.mailto} className={className} data-cta-location={ctaLocation}>
      <MailIcon className="h-4 w-4" />
      <span>{BUSINESS.email}</span>
    </a>
  );
}
