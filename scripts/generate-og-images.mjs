// Generates branded 1200×630 Open Graph / Twitter card JPEGs into public/og/.
//   node scripts/generate-og-images.mjs
// Static JPEGs (≈100–200 KB) load reliably in WhatsApp, Facebook, LinkedIn and X previews.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { logoMarkSvg, NAVY_DEEP, GOLD, GOLD_LIGHT, IVORY } from './brand.mjs';

const W = 1200;
const H = 630;

const font = (p) => readFile(new URL(`../node_modules/${p}`, import.meta.url));
const fonts = [
  { name: 'Cormorant', data: await font('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff'), weight: 600, style: 'normal' },
  { name: 'Cormorant', data: await font('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'Inter', data: await font('@fontsource/inter/files/inter-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'Inter', data: await font('@fontsource/inter/files/inter-latin-600-normal.woff'), weight: 600, style: 'normal' },
];

const h = (type, style = {}, ...children) => ({ type, props: { style, children: children.length <= 1 ? children[0] : children } });
const img = (src, style) => ({ type: 'img', props: { src, style } });

const photo = async (file, position = 'right') => {
  const buf = await sharp(`public/images/${file}`).resize(W, H, { fit: 'cover', position }).jpeg({ quality: 80 }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
};
const logo = `data:image/svg+xml;base64,${Buffer.from(logoMarkSvg({ width: 96, height: 112 })).toString('base64')}`;

const PAGES = [
  { key: 'home', bg: 'hero-luxury-living-room.jpg', headline: null },
  { key: 'services', bg: 'fabric-detail.jpg', headline: 'Professional Cleaning & Nano Coating Services' },
  { key: 'about', bg: 'hero-luxury-living-room.jpg', headline: 'Surface Care with a Premium Standard' },
  { key: 'contact', bg: 'bedroom-mattress.jpg', headline: 'Get a Free Cleaning Quotation', extra: 'WhatsApp +971 52 512 5623' },
  { key: 'areas', bg: 'hero-luxury-living-room.jpg', headline: 'Serving Dubai, Abu Dhabi & Sharjah' },
  { key: 'dubai', bg: 'hero-luxury-living-room.jpg', headline: 'Sofa, Carpet & Mattress Cleaning in Dubai' },
  { key: 'abu-dhabi', bg: 'carpet-detail.jpg', headline: 'Sofa & Carpet Cleaning in Abu Dhabi' },
  { key: 'sharjah', bg: 'kitchen-tiles.jpg', headline: 'Sofa, Carpet & Tile Cleaning in Sharjah' },
  { key: 'guides', bg: 'carpet-detail.jpg', headline: 'Fabric, Carpet & Tile Care Guides' },
  { key: 'faq', bg: 'bedroom-mattress.jpg', headline: 'Your Cleaning Questions, Answered' },
];

function card(bg, { headline, extra }) {
  const isHome = !headline;
  return h(
    'div',
    { width: W, height: H, display: 'flex', position: 'relative', backgroundColor: NAVY_DEEP, fontFamily: 'Inter' },
    img(bg, { position: 'absolute', top: 0, left: 0, width: W, height: H, objectFit: 'cover' }),
    h('div', {
      position: 'absolute', top: 0, left: 0, width: W, height: H, display: 'flex',
      backgroundImage: 'linear-gradient(90deg, rgba(7,15,32,0.97) 0%, rgba(7,15,32,0.93) 46%, rgba(7,15,32,0.55) 72%, rgba(7,15,32,0.15) 100%)',
    }),
    h('div', { position: 'absolute', top: 28, left: 28, right: 28, bottom: 28, display: 'flex', border: `1.5px solid rgba(201,169,110,0.55)` }),
    h(
      'div',
      { position: 'absolute', top: 72, left: 84, width: 700, height: H - 144, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },
      h(
        'div',
        { display: 'flex', alignItems: 'center' },
        img(logo, { width: 64, height: 75 }),
        h(
          'div',
          { display: 'flex', flexDirection: 'column', marginLeft: 22 },
          h('div', { fontFamily: 'Cormorant', fontWeight: 700, fontSize: isHome ? 30 : 34, letterSpacing: 6, color: IVORY }, 'NANO SHIELD'),
          h('div', { fontSize: 14, fontWeight: 600, letterSpacing: 9, color: GOLD, marginTop: 2 }, 'FABRIC GLOW'),
        ),
      ),
      isHome
        ? h(
            'div',
            { display: 'flex', flexDirection: 'column' },
            h('div', { fontFamily: 'Cormorant', fontWeight: 700, fontSize: 104, lineHeight: 1, letterSpacing: 4, color: GOLD_LIGHT }, 'NANO SHIELD'),
            h('div', { width: 120, height: 2, backgroundColor: GOLD, marginTop: 26, marginBottom: 26 }),
            h('div', { fontSize: 27, fontWeight: 600, letterSpacing: 5, color: IVORY }, 'PREMIUM SURFACE CARE'),
            h('div', { fontSize: 27, fontWeight: 600, letterSpacing: 5, color: IVORY, marginTop: 6 }, '& PROTECTION'),
          )
        : h(
            'div',
            { display: 'flex', flexDirection: 'column' },
            h('div', { width: 100, height: 2, backgroundColor: GOLD, marginBottom: 28 }),
            h('div', { fontFamily: 'Cormorant', fontWeight: 600, fontSize: 68, lineHeight: 1.05, color: IVORY, maxWidth: 680 }, headline),
            extra ? h('div', { fontSize: 24, fontWeight: 600, color: GOLD_LIGHT, marginTop: 22 }, extra) : null,
          ),
      h(
        'div',
        { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 700 },
        h('div', { fontSize: 19, fontWeight: 600, letterSpacing: 5, color: GOLD }, 'DUBAI  |  ABU DHABI  |  SHARJAH'),
      ),
    ),
    h('div', { position: 'absolute', right: 56, bottom: 50, fontSize: 18, color: IVORY, opacity: 0.85, display: 'flex' }, 'nanoshieldfabricglow.com'),
  );
}

await mkdir('public/og', { recursive: true });
for (const page of PAGES) {
  const bg = await photo(page.bg);
  const tree = card(bg, page);
  // strip null children
  const clean = JSON.parse(JSON.stringify(tree, (k, v) => (Array.isArray(v) ? v.filter((x) => x !== null) : v)));
  const svg = await satori(clean, { width: W, height: H, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
  const jpg = await sharp(png).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' }).toBuffer();
  const meta = await sharp(jpg).metadata();
  await writeFile(`public/og/${page.key}.jpg`, jpg);
  console.log(`public/og/${page.key}.jpg ${meta.width}x${meta.height} ${(jpg.length / 1024).toFixed(0)} KB`);
}
