import { BUSINESS, CONTACT_LINKS } from '@/lib/site-config';
import { whatsappUrl, type WhatsAppContext } from '@/lib/whatsapp';
import { MailIcon, PhoneIcon, WhatsAppIcon } from './Icons';

type CtaProps = {
  /** Where the button sits — sent to analytics as button_location. */
  ctaLocation: string;
  context?: WhatsAppContext & { serviceSlug?: string; citySlug?: string };
  className?: string;
  children?: React.ReactNode;
  variant?: 'solid' | 'outline-light' | 'outline-dark' | 'bare';
  icon?: boolean;
};

/** WhatsApp click-to-chat link with a contextual, URL-encoded prefilled message. */
export function WhatsAppLink({ ctaLocation, context, className, children, variant = 'solid', icon = true }: CtaProps) {
  const base =
    variant === 'solid' ? 'btn-whatsapp' : variant === 'outline-light' ? 'btn-outline-light' : variant === 'outline-dark' ? 'btn-outline-dark' : '';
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
      {icon && <WhatsAppIcon />}
      {children ?? 'WhatsApp us'}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

export function PhoneLink({
  ctaLocation,
  className,
  label,
  secondary = false,
  icon = true,
}: {
  ctaLocation: string;
  className?: string;
  label?: string;
  secondary?: boolean;
  icon?: boolean;
}) {
  return (
    <a href={secondary ? CONTACT_LINKS.telSecondary : CONTACT_LINKS.tel} className={className} data-cta-location={ctaLocation}>
      {icon && <PhoneIcon className="h-4 w-4 shrink-0" />}
      <span>{label ?? (secondary ? BUSINESS.secondaryPhoneDisplay : BUSINESS.phoneDisplay)}</span>
    </a>
  );
}

export function EmailLink({ ctaLocation, className, secondary = false, icon = true }: { ctaLocation: string; className?: string; secondary?: boolean; icon?: boolean }) {
  return (
    <a href={secondary ? CONTACT_LINKS.mailtoSecondary : CONTACT_LINKS.mailto} className={className} data-cta-location={ctaLocation}>
      {icon && <MailIcon className="h-4 w-4 shrink-0" />}
      <span className="break-all">{secondary ? BUSINESS.secondaryEmail : BUSINESS.email}</span>
    </a>
  );
}
