// Shared brand geometry for generated assets (logo, favicons, OG images).
export const NAVY = '#0b1a33';
export const NAVY_DEEP = '#070f20';
export const GOLD = '#c9a96e';
export const GOLD_LIGHT = '#e3cfa3';
export const IVORY = '#faf7f1';

/** Shield monogram SVG (viewBox 0 0 48 56). Text-free so it renders identically everywhere. */
export function logoMarkSvg({ width = 48, height = 56 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 56" width="${width}" height="${height}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f0dfb8"/><stop offset="0.5" stop-color="#c9a96e"/><stop offset="1" stop-color="#9c7b40"/>
    </linearGradient>
  </defs>
  <path d="M24 2 44 9v18c0 13.6-8.7 22.6-20 27C12.7 49.6 4 40.6 4 27V9L24 2Z" fill="${NAVY}" stroke="url(#g)" stroke-width="2.5"/>
  <path d="M15.5 38V17.5h4l9 13.6V17.5h4V38h-4l-9-13.6V38h-4Z" fill="url(#g)"/>
  <path d="M36 12.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="#f0dfb8"/>
</svg>`;
}

/** Square icon: shield centred on a navy rounded tile (for app icons / favicons). */
export function squareIconSvg(size = 512, { rounded = true, background = NAVY } = {}) {
  const r = rounded ? size * 0.2 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f0dfb8"/><stop offset="0.5" stop-color="#c9a96e"/><stop offset="1" stop-color="#9c7b40"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="${(r / size) * 64}" fill="${background}"/>
  <g transform="translate(9.5 5) scale(0.94)">
    <path d="M24 2 44 9v18c0 13.6-8.7 22.6-20 27C12.7 49.6 4 40.6 4 27V9L24 2Z" fill="${NAVY_DEEP}" stroke="url(#g)" stroke-width="2.8"/>
    <path d="M15.5 38V17.5h4l9 13.6V17.5h4V38h-4l-9-13.6V38h-4Z" fill="url(#g)"/>
  </g>
</svg>`;
}
