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

const photo = async (file, position = 'centre') => {
  const buf = await sharp(`public/images/${file}`).resize(W - PANEL + 60, H, { fit: 'cover', position }).jpeg({ quality: 80 }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
};
const logo = `data:image/svg+xml;base64,${Buffer.from(logoMarkSvg({ width: 96, height: 108 })).toString('base64')}`;
// Authentic UAE flag proportions (1:2) — red hoist band ¼ of the width; green / white / black stripes.
const flag = `data:image/svg+xml;base64,${Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 6"><rect width="12" height="2" fill="#00732F"/><rect y="2" width="12" height="2" fill="#FFFFFF"/><rect y="4" width="12" height="2" fill="#000000"/><rect width="3" height="6" fill="#FF0000"/></svg>',
).toString('base64')}`;

const PAGES = [
  { key: 'home', bg: 'hero-villa.jpg', pos: 'centre', eyebrow: 'Premium cleaning & protection', headline: 'Protect what makes your space beautiful.' },
  { key: 'services', bg: 'curtains.jpg', pos: 'centre', eyebrow: 'Our services', headline: 'One standard of care. Every surface.' },
  { key: 'areas', bg: 'hero-villa.jpg', pos: 'centre', eyebrow: 'UAE coverage', headline: 'One UAE. Three key service regions.' },
  { key: 'dubai', bg: 'hero-luxury-living-room.jpg', pos: 'right', eyebrow: 'Dubai', headline: 'Sofa, carpet & mattress cleaning in Dubai' },
  { key: 'abu-dhabi', bg: 'carpet-detail.jpg', pos: 'centre', eyebrow: 'Abu Dhabi', headline: 'Sofa & carpet cleaning in Abu Dhabi' },
  { key: 'sharjah', bg: 'dining-chairs.jpg', pos: 'centre', eyebrow: 'Sharjah', headline: 'Sofa, carpet & tile cleaning in Sharjah' },
  { key: 'guides', bg: 'about-editorial.jpg', pos: 'centre', eyebrow: 'Care guides', headline: 'Fabric, carpet & tile care, explained' },
  { key: 'faq', bg: 'bedroom-mattress.jpg', pos: 'centre', eyebrow: 'FAQ', headline: 'Your cleaning questions, answered' },
];

const PANEL = 640; // navy editorial panel width; the interior photo fills the rest

function card(bg, { eyebrow, headline }) {
  return h(
    'div',
    { width: W, height: H, display: 'flex', position: 'relative', backgroundColor: NAVY_DEEP, fontFamily: 'Inter' },
    img(bg, { position: 'absolute', top: 0, left: PANEL - 60, width: W - PANEL + 60, height: H, objectFit: 'cover' }),
    // soft blend from panel into photo
    h('div', {
      position: 'absolute', top: 0, left: PANEL - 60, width: 220, height: H, display: 'flex',
      backgroundImage: 'linear-gradient(90deg, rgba(11,19,32,1) 0%, rgba(11,19,32,0.75) 35%, rgba(11,19,32,0) 100%)',
    }),
    h('div', { position: 'absolute', top: 0, left: 0, width: PANEL - 60, height: H, display: 'flex', backgroundColor: NAVY_DEEP }),
    // champagne hairline frame
    h('div', { position: 'absolute', top: 26, left: 26, right: 26, bottom: 26, display: 'flex', border: '1px solid rgba(198,166,107,0.5)' }),
    h(
      'div',
      { position: 'absolute', top: 70, left: 78, width: PANEL - 120, height: H - 140, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },
      h(
        'div',
        { display: 'flex', alignItems: 'center' },
        img(logo, { width: 56, height: 63 }),
        h(
          'div',
          { display: 'flex', flexDirection: 'column', marginLeft: 20 },
          h('div', { fontFamily: 'Cormorant', fontWeight: 600, fontSize: 32, letterSpacing: 5, color: IVORY, lineHeight: 1 }, 'NANO SHIELD'),
          h('div', { fontSize: 12, fontWeight: 600, letterSpacing: 6, color: GOLD, marginTop: 7 }, 'FABRIC GLOW'),
        ),
      ),
      h(
        'div',
        { display: 'flex', flexDirection: 'column' },
        h('div', { fontSize: 15, fontWeight: 600, letterSpacing: 5, color: GOLD, textTransform: 'uppercase' }, eyebrow.toUpperCase()),
        h('div', { width: 64, height: 1.5, backgroundColor: GOLD, marginTop: 20, marginBottom: 22 }),
        h('div', { fontFamily: 'Cormorant', fontWeight: 600, fontSize: headline.length > 34 ? 54 : 62, lineHeight: 1.02, letterSpacing: 1, color: IVORY }, headline.toUpperCase()),
      ),
      h(
        'div',
        { display: 'flex', alignItems: 'center' },
        img(flag, { width: 34, height: 17 }),
        h('div', { width: 1, height: 18, backgroundColor: GOLD, marginLeft: 16, marginRight: 16 }),
        h('div', { fontSize: 15, fontWeight: 600, letterSpacing: 4, color: GOLD_LIGHT }, 'DUBAI  |  ABU DHABI  |  SHARJAH'),
      ),
    ),
    h(
      'div',
      { position: 'absolute', right: 54, bottom: 48, display: 'flex', padding: '9px 16px', backgroundColor: 'rgba(11,19,32,0.82)', fontSize: 16, color: IVORY, letterSpacing: 1 },
      'nanoshieldfabricglow.com',
    ),
  );
}

await mkdir('public/og', { recursive: true });
for (const page of PAGES) {
  const bg = await photo(page.bg, page.pos);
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
