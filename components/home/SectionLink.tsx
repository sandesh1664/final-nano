'use client';

import { onSectionLinkClick } from '@/lib/ui/scroll';

/** Anchor to a homepage section (/#id) with offset-aware smooth scrolling. */
export function SectionLink({ id, className, children, ...rest }: { id: string; className?: string; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'>) {
  return (
    <a href={id === 'home' ? '/' : `/#${id}`} className={className} onClick={(e) => onSectionLinkClick(e, id)} {...rest}>
      {children}
    </a>
  );
}
