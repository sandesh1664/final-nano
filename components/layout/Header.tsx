import { QUOTE_HREF } from '@/lib/routes';
import { Logo } from '@/components/ui/Logo';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { whatsappUrl } from '@/lib/whatsapp';
import { HeaderShell } from './HeaderShell';
import { NavLinks } from './NavLinks';
import { MobileMenu } from './MobileMenu';
import { QuoteLink } from './QuoteLink';

export function Header() {
  return (
    <HeaderShell>
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden xl:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location="header"
            className="btn-whatsapp hidden h-11 w-11 shrink-0 min-[370px]:inline-flex 2xl:w-auto 2xl:px-5 2xl:text-sm"
          >
            <WhatsAppIcon />
            <span className="hidden 2xl:inline">WhatsApp</span>
            <span className="sr-only 2xl:hidden">Chat with Nano Shield on WhatsApp</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <QuoteLink href={QUOTE_HREF} className="btn-gold hidden min-h-11 px-5 text-[0.78rem] tracking-[0.12em] uppercase md:inline-flex">
            Get a free quote
          </QuoteLink>
          <MobileMenu />
        </div>
      </div>
    </HeaderShell>
  );
}
