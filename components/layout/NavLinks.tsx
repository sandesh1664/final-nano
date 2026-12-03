'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MAIN_NAV } from '@/lib/routes';
import { onSectionLinkClick } from '@/lib/ui/scroll';

/** Desktop section navigation with scroll-spy (aria-current marks the section in view). */
export function NavLinks() {
  const pathname = usePathname();
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    if (pathname !== '/') return;
    const sections = MAIN_NAV.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => Boolean(el));
    let frame = 0;
    const update = () => {
      frame = 0;
      // The active section is the last one whose top has passed the upper third of the viewport.
      let current = 'home';
      for (const el of sections) if (el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = el.id;
      // At the very bottom of the page, the last section is active even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1]?.id ?? current;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <ul className="flex items-center gap-1 2xl:gap-2">
      {MAIN_NAV.map((item) => {
        const current = pathname === '/' && active === item.id;
        return (
          <li key={item.id}>
            <a
              href={item.href}
              onClick={(e) => onSectionLinkClick(e, item.id)}
              aria-current={current ? 'true' : undefined}
              className={`relative inline-flex min-h-11 items-center px-2.5 text-[0.8rem] font-medium tracking-[0.06em] whitespace-nowrap transition-colors 2xl:px-3.5 2xl:text-sm ${
                current ? 'text-gold-light' : 'text-ivory/80 hover:text-ivory'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-2.5 bottom-2 h-px origin-left bg-gold transition-transform duration-300 2xl:inset-x-3.5 ${current ? 'scale-x-100' : 'scale-x-0'}`}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
