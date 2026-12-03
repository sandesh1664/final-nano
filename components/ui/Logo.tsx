import Link from 'next/link';

/** Shield monogram — shared geometry with /public/logo.svg and app/icon.svg. */
export function LogoMark({ className = 'h-10 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nsfg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0dfb8" />
          <stop offset="0.5" stopColor="#c9a96e" />
          <stop offset="1" stopColor="#9c7b40" />
        </linearGradient>
      </defs>
      <path d="M24 2 44 9v18c0 13.6-8.7 22.6-20 27C12.7 49.6 4 40.6 4 27V9L24 2Z" fill="#0b1a33" stroke="url(#nsfg-gold)" strokeWidth="2.5" />
      <path d="M15.5 38V17.5h4l9 13.6V17.5h4V38h-4l-9-13.6V38h-4Z" fill="url(#nsfg-gold)" />
      <path d="M36 12.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="#f0dfb8" />
    </svg>
  );
}

export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Nano Shield Fabric Glow — home">
      <LogoMark className="h-11 w-auto shrink-0" />
      <span className="leading-none">
        <span className={`block font-display text-[1.35rem] font-semibold tracking-[0.14em] ${tone === 'light' ? 'text-ivory' : 'text-navy-900'}`}>NANO SHIELD</span>
        <span className={`mt-1 block text-[0.62rem] font-semibold tracking-[0.42em] ${tone === 'light' ? 'text-gold' : 'text-gold-dark'}`}>FABRIC GLOW</span>
      </span>
    </Link>
  );
}
