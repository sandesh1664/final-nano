import Link from 'next/link';
import { MAIN_NAV } from '@/lib/routes';
import { Logo } from '@/components/ui/Logo';
import { PhoneLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { MobileMenu } from './MobileMenu';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/15 bg-navy-950/95 backdrop-blur supports-[backdrop-filter]:bg-navy-950/90">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm font-medium text-ivory/85 transition-colors hover:text-gold-light">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <PhoneLink ctaLocation="header" className="hidden items-center gap-2 text-sm font-medium text-ivory/85 hover:text-gold-light xl:inline-flex" />
          <WhatsAppLink ctaLocation="header" className="hidden min-h-11 px-5 text-sm sm:inline-flex">
            WhatsApp
          </WhatsAppLink>
          <Link href="/contact#quote" className="btn-gold hidden min-h-11 px-5 text-sm md:inline-flex">
            Free quote
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
