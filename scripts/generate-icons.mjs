// Generates logo + favicon assets from the brand SVG.
//   node scripts/generate-icons.mjs
import { writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { logoMarkSvg, squareIconSvg, IVORY } from './brand.mjs';

const out = async (path, buf) => {
  await writeFile(path, buf);
  console.log('wrote', path, `${(buf.length / 1024).toFixed(1)} KB`);
};

await mkdir('public', { recursive: true });

// Vector logo + SVG favicon
await out('public/logo.svg', Buffer.from(logoMarkSvg({ width: 240, height: 280 })));
await out('app/icon.svg', Buffer.from(squareIconSvg(64)));

// Raster logo for structured data (Google prefers a raster logo on a plain background)
const logoPng = await sharp(Buffer.from(logoMarkSvg({ width: 360, height: 420 })))
  .resize(380, 380, { fit: 'contain', background: IVORY })
  .flatten({ background: IVORY })
  .extend({ top: 66, bottom: 66, left: 66, right: 66, background: IVORY })
  .resize(512, 512)
  .png({ compressionLevel: 9 })
  .toBuffer();
await out('public/logo-512.png', logoPng);

// PWA / Apple icons
const square = (size) => sharp(Buffer.from(squareIconSvg(size, { rounded: false }))).png({ compressionLevel: 9 }).toBuffer();
await out('public/icon-192.png', await square(192));
await out('public/icon-512.png', await square(512));
await out('app/apple-icon.png', await square(180));

// favicon.ico containing 16, 32 and 48 px PNGs
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(squareIconSvg(s * 4))).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0);
  e.writeUInt8(sizes[i], 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(png.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += png.length;
  return e;
});
await out('app/favicon.ico', Buffer.concat([header, ...entries, ...pngs]));
