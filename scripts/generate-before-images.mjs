// Creates the ILLUSTRATIVE "before" images for the before/after showcase by digitally
// soiling the matching "after" photo (same file, same camera angle, same lighting).
//   node scripts/generate-before-images.mjs
//
// These are demonstration images only — they are NOT Nano Shield customer results, and the
// website labels them as illustrative. Replace public/images/ba/*-before.jpg and *-after.jpg
// with genuine, consented project photos (same angle) whenever they are available.
import sharp from 'sharp';

const DIR = 'public/images/ba';

/** Irregular stain blobs + grime regions rendered as an SVG multiply layer. */
function overlaySvg(w, h, { blobs = [], grime = [] }) {
  const P = (x, y) => `${(x * w).toFixed(1)},${(y * h).toFixed(1)}`;
  const defs = [];
  const body = [];
  grime.forEach((g, i) => {
    defs.push(`
      <filter id="gt${i}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="${g.freq ?? 0.22}" numOctaves="4" seed="${g.seed ?? i + 3}" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 ${g.rgb[0]}  0 0 0 0 ${g.rgb[1]}  0 0 0 0 ${g.rgb[2]}  0 0 0 ${g.contrast ?? 1.5} ${g.bias ?? -0.5}"/>
        <feGaussianBlur stdDeviation="${g.soft ?? 1.2}"/>
      </filter>
      <filter id="gb${i}"><feGaussianBlur stdDeviation="${(g.feather ?? 0.04) * w}"/></filter>
      <mask id="gm${i}"><polygon points="${g.poly.map(([x, y]) => P(x, y)).join(' ')}" fill="#fff" filter="url(#gb${i})"/></mask>`);
    body.push(`<rect width="${w}" height="${h}" filter="url(#gt${i})" mask="url(#gm${i})" opacity="${g.opacity ?? 1}"/>`);
    if (g.tint) body.push(`<polygon points="${g.poly.map(([x, y]) => P(x, y)).join(' ')}" fill="${g.tint}" opacity="${g.tintOpacity ?? 0.12}" filter="url(#gb${i})"/>`);
  });
  blobs.forEach((b, i) => {
    defs.push(`
      <filter id="bf${i}" x="-50%" y="-50%" width="200%" height="200%">
        <feTurbulence type="fractalNoise" baseFrequency="${b.freq ?? 0.03}" numOctaves="3" seed="${b.seed ?? i + 11}"/>
        <feDisplacementMap in="SourceGraphic" scale="${(b.wobble ?? 0.05) * w}" xChannelSelector="R" yChannelSelector="G"/>
        <feGaussianBlur stdDeviation="${b.blur ?? 5}"/>
      </filter>
      <radialGradient id="bg${i}">
        <stop offset="0" stop-color="${b.color}" stop-opacity="${b.opacity}"/>
        <stop offset="${b.ring ? 0.82 : 0.65}" stop-color="${b.color}" stop-opacity="${b.opacity * (b.ring ? 0.75 : 0.85)}"/>
        ${b.ring ? `<stop offset="0.93" stop-color="${b.ringColor ?? b.color}" stop-opacity="${Math.min(1, b.opacity * 1.35)}"/>` : ''}
        <stop offset="1" stop-color="${b.color}" stop-opacity="0"/>
      </radialGradient>`);
    body.push(
      `<ellipse cx="${b.x * w}" cy="${b.y * h}" rx="${b.rx * w}" ry="${b.ry * w}" transform="rotate(${b.rot ?? 0} ${b.x * w} ${b.y * h})" fill="url(#bg${i})" filter="url(#bf${i})"/>`,
    );
  });
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>${defs.join('')}</defs>${body.join('')}</svg>`);
}

const SOIL = [0.36, 0.3, 0.22]; // grey-brown everyday soiling
const SAND = [0.55, 0.47, 0.34];
const COFFEE = '#6b4423';
const SWEAT = '#c9a548';

const JOBS = {
  sofa: {
    grime: [
      { poly: [[0.5, 0.6], [1, 0.58], [1, 0.86], [0.5, 0.86]], rgb: SOIL, opacity: 0.4, tint: '#8a7a62', tintOpacity: 0.2, feather: 0.025 },
      { poly: [[0.6, 0.12], [1, 0.1], [1, 0.52], [0.6, 0.55]], rgb: SOIL, opacity: 0.22, tint: '#9a8a70', tintOpacity: 0.1 },
      { poly: [[0.32, 0.4], [0.62, 0.38], [0.64, 0.52], [0.33, 0.55]], rgb: [0.3, 0.25, 0.2], opacity: 0.45, tint: '#6e604e', tintOpacity: 0.24, feather: 0.02 },
    ],
    blobs: [
      { x: 0.72, y: 0.7, rx: 0.05, ry: 0.028, color: COFFEE, opacity: 0.42, ring: true, rot: -8 },
      { x: 0.87, y: 0.76, rx: 0.03, ry: 0.017, color: COFFEE, opacity: 0.32, ring: true, seed: 5 },
      { x: 0.58, y: 0.75, rx: 0.025, ry: 0.014, color: '#7a5a3a', opacity: 0.25 },
    ],
  },
  mattress: {
    grime: [{ poly: [[0.2, 0.3], [0.85, 0.28], [0.95, 0.72], [0.12, 0.8]], rgb: [0.5, 0.45, 0.32], opacity: 0.18, tint: '#b8aa86', tintOpacity: 0.22 }],
    blobs: [
      { x: 0.46, y: 0.47, rx: 0.085, ry: 0.04, color: SWEAT, opacity: 0.3, ring: true, ringColor: '#a07c32', rot: -10 },
      { x: 0.66, y: 0.39, rx: 0.06, ry: 0.03, color: SWEAT, opacity: 0.26, ring: true, ringColor: '#9c7a35', seed: 21 },
      { x: 0.33, y: 0.63, rx: 0.05, ry: 0.025, color: '#a88a4a', opacity: 0.24, ring: true, seed: 33 },
    ],
  },
  carpet: {
    grime: [
      { poly: [[0.02, 0.36], [0.98, 0.33], [1, 0.95], [0, 0.98]], rgb: SAND, opacity: 0.45, tint: '#8f7c5f', tintOpacity: 0.3, feather: 0.015 },
      { poly: [[0.15, 0.5], [0.9, 0.42], [0.95, 0.68], [0.1, 0.78]], rgb: SOIL, opacity: 0.6, tint: '#6d5c45', tintOpacity: 0.38 },
    ],
    blobs: [
      { x: 0.58, y: 0.56, rx: 0.08, ry: 0.036, color: COFFEE, opacity: 0.6, ring: true, rot: 6 },
      { x: 0.3, y: 0.75, rx: 0.04, ry: 0.02, color: '#5d4a34', opacity: 0.3, seed: 41 },
    ],
  },
  kitchen: {
    grime: [
      { poly: [[0, 0.64], [1, 0.64], [1, 1], [0, 1]], rgb: [0.42, 0.36, 0.26], opacity: 0.28, tint: '#9c8a68', tintOpacity: 0.2, feather: 0.01 },
      { poly: [[0.05, 0.66], [0.95, 0.66], [0.95, 0.75], [0.05, 0.75]], rgb: [0.3, 0.25, 0.18], opacity: 0.35 },
    ],
    blobs: [
      { x: 0.42, y: 0.8, rx: 0.07, ry: 0.02, color: '#5a4630', opacity: 0.32, rot: 3 },
      { x: 0.7, y: 0.88, rx: 0.05, ry: 0.016, color: '#6a5236', opacity: 0.28, seed: 51 },
      { x: 0.2, y: 0.9, rx: 0.04, ry: 0.014, color: '#4f3f2c', opacity: 0.25, seed: 52 },
    ],
    groutRegion: 0.64, groutStrength: 7,
  },
  grout: {
    grime: [{ poly: [[0, 0], [1, 0], [1, 1], [0, 1]], rgb: [0.55, 0.5, 0.42], opacity: 0, tint: '#d6ccb6', tintOpacity: 0.12, feather: 0.001 }],
    groutStrength: 22, groutSpread: 1.6,
    blobs: [],
    grout: true,
  },
};

async function soil(name, job) {
  const after = sharp(`${DIR}/${name}-after.jpg`);
  const { width: w, height: h } = await after.metadata();
  let base = await after.toBuffer();

  if (job.grout || job.groutRegion) {
    // Darken only the grout lines: pixels noticeably darker than their local neighbourhood.
    const fromY = Math.round((job.groutRegion ?? 0) * h);
    const grey = await sharp(base).greyscale().extractChannel(0).raw().toBuffer();
    const local = await sharp(base).greyscale().blur(10).extractChannel(0).raw().toBuffer();
    const speck = await sharp(base).greyscale().blur(40).extractChannel(0).raw().toBuffer();
    const alpha = Buffer.alloc(w * h);
    for (let i = fromY * w; i < alpha.length; i++) {
      const diff = local[i] - grey[i];
      // vary intensity along the lines so it looks like uneven staining, not a drawn grid
      const variation = 0.6 + 0.4 * Math.sin(i * 0.0007 + (speck[i] % 7));
      alpha[i] = Math.max(0, Math.min(235, Math.round((diff - 2) * (job.groutStrength ?? 16) * variation)));
    }
    const spread = job.groutSpread ? await sharp(alpha, { raw: { width: w, height: h, channels: 1 } }).blur(job.groutSpread).linear(1.6, 0).extractChannel(0).raw().toBuffer() : alpha;
    const dark = await sharp({ create: { width: w, height: h, channels: 3, background: '#4a3b28' } })
      .joinChannel(spread, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
    base = await sharp(base).composite([{ input: dark, blend: 'over' }]).toBuffer();
  }

  const overlay = await sharp(overlaySvg(w, h, job)).png().toBuffer();
  const out = await sharp(base)
    .composite([{ input: overlay, blend: 'multiply' }])
    .modulate({ saturation: 0.96 })
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  await sharp(out).toFile(`${DIR}/${name}-before.jpg`);
  console.log(`${DIR}/${name}-before.jpg ${w}x${h}`);
}

/** Fabric protection: replace the beaded droplets with clean fabric, then add an absorbed stain. */
async function protection() {
  const src = `${DIR}/protection-after.jpg`;
  const { width: w, height: h } = await sharp(src).metadata();
  // 1) Remove the beaded droplets: replace dark droplet pixels (and a halo) with fabric
  //    sampled from a clean, equally focused band just below them.
  const shift = Math.round(0.21 * h);
  const lum = await sharp(src).greyscale().extractChannel(0).raw().toBuffer();
  const rgb = await sharp(src).removeAlpha().raw().toBuffer();
  const raw = Buffer.alloc(w * h);
  for (let y = Math.round(0.355 * h); y < Math.round(0.55 * h); y++)
    for (let x = Math.round(0.32 * w); x < Math.round(0.67 * w); x++) {
      const i = y * w + x;
      const r = rgb[i * 3], g = rgb[i * 3 + 1];
      const background = x > 0.56 * w && y < 0.405 * h; // out-of-focus sofa behind the arm
      if (!background && (lum[i] < 110 || (r - g > 16 && lum[i] < 150))) raw[i] = 255;
    }
  const mask = await sharp(raw, { raw: { width: w, height: h, channels: 1 } }).blur(6).linear(6, 0).blur(2).extractChannel(0).raw().toBuffer();
  const shifted = await sharp(src).extract({ left: 0, top: shift, width: w, height: h - shift })
    .extend({ bottom: shift, extendWith: 'copy' }).removeAlpha().raw().toBuffer();
  const out = Buffer.from(rgb);
  for (let i = 0; i < w * h; i++) {
    const a = mask[i] / 255;
    if (a > 0) for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.round(rgb[i * 3 + c] * (1 - a) + shifted[i * 3 + c] * a);
  }
  const cleaned = await sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer();
  // 2) Add the coffee absorbed into the untreated weave (multiply keeps the fabric texture).
  const stain = overlaySvg(w, h, {
    blobs: [
      { x: 0.5, y: 0.45, rx: 0.17, ry: 0.07, color: '#704520', opacity: 0.8, ring: true, ringColor: '#4a2d14', wobble: 0.05, rot: -4, blur: 4 },
      { x: 0.47, y: 0.45, rx: 0.1, ry: 0.045, color: '#5a3a1c', opacity: 0.35, seed: 61, blur: 9 },
    ],
  });
  await sharp(cleaned).composite([{ input: await sharp(stain).png().toBuffer(), blend: 'multiply' }]).jpeg({ quality: 86, mozjpeg: true }).toFile(`${DIR}/protection-before.jpg`);
  console.log(`${DIR}/protection-before.jpg ${w}x${h}`);
}

for (const [name, job] of Object.entries(JOBS)) await soil(name, job);
await protection();
