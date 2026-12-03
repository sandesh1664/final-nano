import Link from 'next/link';
import { CONTACT_LINKS } from '@/lib/site-config';
import { whatsappUrl } from '@/lib/whatsapp';
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/Icons';

/** Mobile-first sticky contact bar (hidden on large screens, where a floating button is shown). */
export function FloatingWhatsApp() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-navy-950/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="grid grid-cols-[1fr_auto_auto] gap-2">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp min-h-12 text-sm" data-cta-location="floating_mobile">
            <WhatsAppIcon /> WhatsApp
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
          <a href={CONTACT_LINKS.tel} className="btn-outline-light min-h-12 px-4 text-sm" data-cta-location="floating_mobile" aria-label="Call Nano Shield">
            <PhoneIcon className="h-5 w-5" />
          </a>
          <Link href="/contact#quote" className="btn-gold min-h-12 px-4 text-sm">
            Quote
          </Link>
        </div>
      </div>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-location="floating_desktop"
        className="fixed right-6 bottom-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl ring-4 ring-white/70 transition-transform hover:scale-105 lg:inline-flex"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="sr-only">Chat with Nano Shield on WhatsApp (opens in a new tab)</span>
      </a>
    </>
  );
}
