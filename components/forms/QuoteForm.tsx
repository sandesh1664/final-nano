import { SERVICE_OPTIONS } from '@/lib/content/services';
import { CITY_OPTIONS } from '@/lib/content/areas';
import { BUSINESS, CONTACT_LINKS } from '@/lib/site-config';
import { LeadForm } from './LeadForm';

/** Server wrapper: passes option lists so service/area copy is not shipped in the client bundle. */
export function QuoteForm(props: { defaultService?: string; defaultCity?: string; formLocation?: string }) {
  return (
    <>
      <LeadForm serviceOptions={SERVICE_OPTIONS} cityOptions={CITY_OPTIONS} {...props} />
      <noscript>
        <p className="mt-4 rounded-xl bg-sand p-4 text-sm">
          The quotation form needs JavaScript. You can also reach us on WhatsApp at{' '}
          <a href={`https://wa.me/${BUSINESS.whatsappNumber}`} className="underline">{BUSINESS.phoneDisplay}</a>, by phone at{' '}
          <a href={CONTACT_LINKS.tel} className="underline">{BUSINESS.phoneDisplay}</a> or by email at{' '}
          <a href={CONTACT_LINKS.mailto} className="underline">{BUSINESS.email}</a>.
        </p>
      </noscript>
    </>
  );
}
