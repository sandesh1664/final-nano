// Nano Shield brand system — single source of truth for generated assets
// (logos, favicons, social icon, OG images). The React <LogoMark> mirrors MARK_PATHS.

export const NAVY = '#101B2B'; // midnight navy
export const NAVY_DEEP = '#0B1320';
export const CHARCOAL = '#20252C';
export const IVORY = '#F7F5F0';
export const GOLD = '#C6A66B'; // champagne gold
export const GOLD_LIGHT = '#E4D2A8';
export const GOLD_DARK = '#8E6F37';
export const GREY = '#858585';

/**
 * Mark geometry (viewBox 0 0 64 72):
 *  - geometric shield with straight shoulders and a drawn point,
 *  - a fine inner contour = the invisible protective layer,
 *  - an "N" whose diagonal is woven from three parallel threads (fabric fibres).
 */
export const MARK = {
  viewBox: '0 0 64 72',
  shield: 'M32 2.5 60 10.6V36c0 16.2-11.4 27.4-28 33.5C15.4 63.4 4 52.2 4 36V10.6L32 2.5Z',
  inner: 'M32 8.2 54.6 14.8V36c0 13.3-9 22.6-22.6 28.1C18.4 58.6 9.4 49.3 9.4 36V14.8L32 8.2Z',
  stems: [
    { x: 19.6, y: 21.5, w: 4.8, h: 27 },
    { x: 39.6, y: 21.5, w: 4.8, h: 27 },
  ],
  threads: [0, 1, 2].map((k) => ({ x1: 21.6 + k * 3.25, y1: 21.5, x2: 36.6 + k * 3.25, y2: 48.5 })),
};

const goldGradient = (id) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EBDDB8"/><stop offset="0.55" stop-color="${GOLD}"/><stop offset="1" stop-color="#9A7A44"/></linearGradient>`;

/**
 * Inner SVG markup for the mark.
 * tone: 'color' (navy shield, gold line-work) | 'gold' (transparent, gold line-work)
 *       | 'white' | 'navy' (single-colour versions)
 */
export function markBody(tone = 'color', id = 'nsg') {
  const ink = tone === 'white' ? '#FFFFFF' : tone === 'navy' ? NAVY : `url(#${id})`;
  const fill = tone === 'color' ? NAVY : 'none';
  const stems = MARK.stems.map((s) => `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" fill="${ink}"/>`).join('');
  const threads = MARK.threads
    .map((t) => `<line x1="${t.x1}" y1="${t.y1}" x2="${t.x2}" y2="${t.y2}" stroke="${ink}" stroke-width="1.75"/>`)
    .join('');
  return `${tone === 'color' || tone === 'gold' ? `<defs>${goldGradient(id)}<clipPath id="${id}c"><rect x="19.6" y="21.5" width="24.8" height="27"/></clipPath></defs>` : `<defs><clipPath id="${id}c"><rect x="19.6" y="21.5" width="24.8" height="27"/></clipPath></defs>`}
  <path d="${MARK.shield}" fill="${fill}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="miter"/>
  <path d="${MARK.inner}" fill="none" stroke="${ink}" stroke-width="0.8" stroke-opacity="0.55"/>
  ${stems}<g clip-path="url(#${id}c)">${threads}</g>`;
}

export function logoMarkSvg({ width = 64, height = 72, tone = 'color' } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK.viewBox}" width="${width}" height="${height}">${markBody(tone)}</svg>`;
}

/** Square icon: mark centred on a navy tile (favicons, app icons, social avatar). */
export function squareIconSvg(size = 512, { rounded = true, background = NAVY, scale = 0.78 } = {}) {
  const r = rounded ? 64 * 0.2 : 0;
  const markH = 64 * scale;
  const markW = (markH * 64) / 72;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <rect width="64" height="64" rx="${r}" fill="${background}"/>
  <svg x="${(64 - markW) / 2}" y="${(64 - markH) / 2}" width="${markW}" height="${markH}" viewBox="${MARK.viewBox}">${markBody('gold', 'sq')}</svg>
</svg>`;
}
