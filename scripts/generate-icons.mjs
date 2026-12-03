// Generates the complete Nano Shield identity set from scripts/brand.mjs.
//   node scripts/generate-icons.mjs        (npm run icons)
//
// Output
//   public/brand/logo.svg            main lockup, full colour (light backgrounds)
//   public/brand/logo-reverse.svg    full colour for dark/navy backgrounds
//   public/brand/logo-white.svg      single-colour white
//   public/brand/logo-dark.svg       single-colour midnight navy
//   public/brand/logo-mark.svg       symbol only (full colour) + -white / -navy / -gold variants
//   public/brand/logo-1200.png       raster lockup (press, email signatures)
//   public/brand/social-icon-1080.png  square avatar for Instagram/Facebook/WhatsApp Business
//   public/logo.svg, public/logo-512.png (structured-data logo), public/icon-192/512.png,
//   app/icon.svg, app/apple-icon.png, app/favicon.ico
// Text is converted to vector paths (satori) so the SVGs render identically without fonts.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { MARK, markBody, logoMarkSvg, squareIconSvg, NAVY, IVORY, GOLD, GOLD_DARK } from './brand.mjs';

const out = async (path, buf) => {
  await writeFile(path, buf);
  console.log('wrote', path, `${(buf.length / 1024).toFixed(1)} KB`);
};
const font = (p) => readFile(new URL(`../node_modules/${p}`, import.meta.url));
const fonts = [
  { name: 'Cormorant', data: await font('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff'), weight: 600, style: 'normal' },
  { name: 'Inter', data: await font('@fontsource/inter/files/inter-latin-600-normal.woff'), weight: 600, style: 'normal' },
];

/** Wordmark rendered to SVG paths. */
async function wordmark(top, bottom) {
  const tree = {
    type: 'div',
    props: {
      style: { width: 420, height: 72, display: 'flex', flexDirection: 'column', justifyContent: 'center' },
      children: [
        { type: 'div', props: { style: { fontFamily: 'Cormorant', fontWeight: 600, fontSize: 40, letterSpacing: 5.6, color: top, lineHeight: 1 }, children: 'NANO SHIELD' } },
        { type: 'div', props: { style: { fontFamily: 'Inter', fontWeight: 600, fontSize: 11, letterSpacing: 5.2, color: bottom, marginTop: 7, marginLeft: 2 }, children: 'FABRIC GLOW' } },
      ],
    },
  };
  return satori(tree, { width: 420, height: 72, fonts });
}

async function lockup({ tone, top, bottom }) {
  const markW = 64;
  const gap = 18;
  const text = (await wordmark(top, bottom)).replace('<svg ', `<svg x="${markW + gap}" y="0" `);
  const draft = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 72" width="520" height="72"><svg x="0" y="0" width="64" height="72" viewBox="${MARK.viewBox}">${markBody(tone, `l${tone}`)}</svg>${text}</svg>`;
  const bbox = new Resvg(draft).getBBox();
  const width = Math.ceil(bbox.x + bbox.width + 2);
  return draft.replace('viewBox="0 0 520 72" width="520"', `viewBox="0 0 ${width} 72" width="${width}"`);
}

await mkdir('public/brand', { recursive: true });

const variants = {
  logo: { tone: 'color', top: NAVY, bottom: GOLD_DARK },
  'logo-reverse': { tone: 'gold', top: IVORY, bottom: GOLD },
  'logo-white': { tone: 'white', top: '#FFFFFF', bottom: '#FFFFFF' },
  'logo-dark': { tone: 'navy', top: NAVY, bottom: NAVY },
};
for (const [name, v] of Object.entries(variants)) {
  const svg = await lockup(v);
  await out(`public/brand/${name}.svg`, Buffer.from(svg));
  if (name === 'logo') {
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
    await out('public/brand/logo-1200.png', await sharp(png).png({ compressionLevel: 9 }).toBuffer());
  }
}
for (const tone of ['color', 'white', 'navy', 'gold']) {
  const suffix = tone === 'color' ? '' : `-${tone}`;
  await out(`public/brand/logo-mark${suffix}.svg`, Buffer.from(logoMarkSvg({ width: 256, height: 288, tone })));
}

// Social avatar (platforms crop to a circle — keep the mark well inside the safe zone)
await out('public/brand/social-icon-1080.png', await sharp(Buffer.from(squareIconSvg(1080, { rounded: false, scale: 0.6 }))).png({ compressionLevel: 9 }).toBuffer());

// Legacy paths used by the site / structured data
await out('public/logo.svg', Buffer.from(logoMarkSvg({ width: 256, height: 288 })));
await out('app/icon.svg', Buffer.from(squareIconSvg(64)));
const logoPng = await sharp(Buffer.from(logoMarkSvg({ width: 360, height: 405 })))
  .resize(380, 380, { fit: 'contain', background: IVORY })
  .flatten({ background: IVORY })
  .extend({ top: 66, bottom: 66, left: 66, right: 66, background: IVORY })
  .resize(512, 512)
  .png({ compressionLevel: 9 })
  .toBuffer();
await out('public/logo-512.png', logoPng);

const square = (size) => sharp(Buffer.from(squareIconSvg(size, { rounded: false }))).png({ compressionLevel: 9 }).toBuffer();
await out('public/icon-192.png', await square(192));
await out('public/icon-512.png', await square(512));
await out('app/apple-icon.png', await square(180));

// favicon.ico with 16/32/48 px PNGs (mark slightly larger at tiny sizes for legibility)
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(squareIconSvg(s * 8, { scale: 0.86 }))).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0);
  e.writeUInt8(sizes[i], 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(png.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += png.length;
  return e;
});
await out('app/favicon.ico', Buffer.concat([header, ...entries, ...pngs]));
void GOLD;
