'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/**
 * Sticky header container. On the homepage it starts transparent over the cinematic
 * hero and turns into a refined solid bar once the visitor scrolls; elsewhere it is solid.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const solid = !isHome || scrolled;
  return (
    <header
      data-solid={solid ? 'true' : 'false'}
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
        solid
          ? 'border-gold/15 bg-navy-950/95 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)] backdrop-blur-md supports-[backdrop-filter]:bg-navy-950/85'
          : 'border-transparent bg-transparent'
      }`}
    >
      {children}
    </header>
  );
}
