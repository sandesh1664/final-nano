import Link from 'next/link';
import { useId } from 'react';

/**
 * Nano Shield mark — geometric shield, fine inner "protective layer" contour and an N
 * whose diagonal is woven from three threads. Geometry mirrors scripts/brand.mjs
 * (which generates the standalone SVG/PNG logo files in /public/brand).
 */
export function LogoMark({ className = 'h-11 w-auto', tone = 'color' }: { className?: string; tone?: 'color' | 'gold' | 'white' | 'navy' }) {
  const uid = useId().replace(/:/g, '');
  const ink = tone === 'white' ? '#ffffff' : tone === 'navy' ? '#101b2b' : `url(#g${uid})`;
  return (
    <svg viewBox="0 0 64 72" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ebddb8" />
          <stop offset="0.55" stopColor="#c6a66b" />
          <stop offset="1" stopColor="#9a7a44" />
        </linearGradient>
        <clipPath id={`c${uid}`}>
          <rect x="19.6" y="21.5" width="24.8" height="27" />
        </clipPath>
      </defs>
      <path
        d="M32 2.5 60 10.6V36c0 16.2-11.4 27.4-28 33.5C15.4 63.4 4 52.2 4 36V10.6L32 2.5Z"
        fill={tone === 'color' ? '#101b2b' : 'none'}
        stroke={ink}
        strokeWidth="2.6"
      />
      <path d="M32 8.2 54.6 14.8V36c0 13.3-9 22.6-22.6 28.1C18.4 58.6 9.4 49.3 9.4 36V14.8L32 8.2Z" fill="none" stroke={ink} strokeWidth="0.8" strokeOpacity="0.55" />
      <rect x="19.6" y="21.5" width="4.8" height="27" fill={ink} />
      <rect x="39.6" y="21.5" width="4.8" height="27" fill={ink} />
      <g clipPath={`url(#c${uid})`} stroke={ink} strokeWidth="1.75">
        <line x1="21.6" y1="21.5" x2="36.6" y2="48.5" />
        <line x1="24.85" y1="21.5" x2="39.85" y2="48.5" />
        <line x1="28.1" y1="21.5" x2="43.1" y2="48.5" />
      </g>
    </svg>
  );
}

/** Horizontal lockup. tone="light" for dark backgrounds, "dark" for light backgrounds. */
export function Logo({ tone = 'light', href = '/', compact = false }: { tone?: 'light' | 'dark'; href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="group flex shrink-0 items-center gap-3" aria-label="Nano Shield Fabric Glow — home">
      <LogoMark className={compact ? 'h-10 w-auto shrink-0' : 'h-11 w-auto shrink-0'} tone={tone === 'light' ? 'gold' : 'color'} />
      <span className="leading-none">
        <span className={`block font-display text-[1.32rem] font-semibold tracking-[0.14em] whitespace-nowrap sm:text-[1.42rem] ${tone === 'light' ? 'text-ivory' : 'text-navy-900'}`}>
          NANO SHIELD
        </span>
        <span className={`mt-1.5 block text-[0.6rem] font-semibold tracking-[0.42em] whitespace-nowrap ${tone === 'light' ? 'text-gold' : 'text-gold-dark'}`}>FABRIC GLOW</span>
      </span>
    </Link>
  );
}
