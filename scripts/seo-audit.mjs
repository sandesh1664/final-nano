// Automated SEO / launch audit against a running build.
//   npm run build && npm start   (in another terminal)
//   node scripts/seo-audit.mjs [baseUrl]          default http://localhost:3000
//
// Crawls every URL in sitemap.xml (mapping the production origin onto baseUrl) and checks:
// status codes, unique titles/descriptions, canonical URLs, robots directives, Open Graph &
// Twitter tags, OG image availability, one <h1>, heading order, image alt text, JSON-LD validity,
// internal links, localhost leaks, exposed secrets and the technical SEO files.
const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const PROD = process.env.EXPECTED_SITE_URL || 'https://nanoshieldfabricglow.com';

const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const local = (u) => u.replace(PROD, BASE);

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
function meta(html, key) {
  const tag = html.match(new RegExp(`<meta[^>]+(?:name|property)="${key}"[^>]*>`))?.[0];
  return tag ? decode(attr(tag, 'content') ?? '') : undefined;
}

async function get(url, opts) {
  const res = await fetch(url, { redirect: 'manual', ...opts });
  return { status: res.status, headers: res.headers, text: await res.text() };
}

// ---------- Technical files ----------
for (const [path, type] of [
  ['/sitemap.xml', 'xml'],
  ['/robots.txt', 'text/plain'],
  ['/llms.txt', 'text/plain'],
  ['/llms-full.txt', 'text/plain'],
  ['/favicon.ico', 'image/'],
  ['/icon.svg', 'image/svg'],
  ['/manifest.webmanifest', 'manifest'],
]) {
  const r = await get(BASE + path);
  if (r.status !== 200) fail(`${path} returned ${r.status}`);
  if (!(r.headers.get('content-type') || '').includes(type)) fail(`${path} content-type ${r.headers.get('content-type')}`);
  if (/localhost|127\.0\.0\.1|e2b\.app|vercel\.app/.test(r.text)) fail(`${path} contains a non-production host`);
}
const robots = (await get(BASE + '/robots.txt')).text;
if (!robots.includes(`Sitemap: ${PROD}/sitemap.xml`)) fail('robots.txt does not reference the production sitemap');
if (/Disallow: \/\s*$/m.test(robots)) fail('robots.txt blocks the whole site');
if (/Disallow: \/_next/.test(robots)) fail('robots.txt blocks CSS/JS assets');

const llms = (await get(BASE + '/llms.txt')).text;
for (const s of ['# Nano Shield Fabric Glow', '+971', 'info@nanoshieldfabricglow.com', '## Services', '## Service areas']) if (!llms.includes(s)) fail(`llms.txt missing "${s}"`);

// ---------- Pages from sitemap ----------
const sitemap = (await get(BASE + '/sitemap.xml')).text;
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length < 20) fail(`sitemap has only ${urls.length} URLs`);
for (const u of urls) if (!u.startsWith(PROD)) fail(`sitemap URL not on production domain: ${u}`);
if (urls.some((u) => u.includes('/api/'))) fail('sitemap includes API routes');
const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
if (lastmods.length !== urls.length) fail('every sitemap URL needs a lastmod');

const titles = new Map();
const descriptions = new Map();
const internalLinks = new Set();
const ogImages = new Set();
const schemaTypes = new Set();

for (const url of urls) {
  const path = url.replace(PROD, '') || '/';
  const r = await get(local(url));
  if (r.status !== 200) {
    fail(`${path} → HTTP ${r.status}`);
    continue;
  }
  const html = r.text;
  const head = html.slice(0, html.indexOf('</head>'));

  const title = decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = meta(head, 'description');
  if (!title) fail(`${path}: missing <title>`);
  if (!desc) fail(`${path}: missing meta description`);
  if (title.length > 70) warn(`${path}: title is ${title.length} chars`);
  if (desc && (desc.length < 70 || desc.length > 170)) warn(`${path}: description is ${desc.length} chars`);
  titles.set(title, [...(titles.get(title) || []), path]);
  descriptions.set(desc, [...(descriptions.get(desc) || []), path]);

  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== url) fail(`${path}: canonical "${canonical}" ≠ "${url}"`);
  const robotsMeta = meta(head, 'robots') || '';
  if (/noindex/.test(robotsMeta)) fail(`${path}: noindex on a public page`);
  if (!/^en-AE$/.test(html.match(/<html[^>]+lang="([^"]+)"/)?.[1] ?? '')) fail(`${path}: html lang is not en-AE`);

  for (const k of ['og:title', 'og:description', 'og:type', 'og:url', 'og:site_name', 'og:image', 'og:image:alt', 'og:locale', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!meta(head, k)) fail(`${path}: missing ${k}`);
  }
  if (meta(head, 'og:url') !== url) fail(`${path}: og:url mismatch`);
  if (meta(head, 'twitter:card') !== 'summary_large_image') fail(`${path}: twitter:card should be summary_large_image`);
  const ogImage = meta(head, 'og:image');
  if (ogImage && !ogImage.startsWith(PROD)) fail(`${path}: og:image is not an absolute production URL`);
  if (ogImage) ogImages.add(ogImage);

  if (/localhost|127\.0\.0\.1|\.e2b\.app|\.vercel\.app/.test(html)) fail(`${path}: contains a non-production host`);
  if (/(SMTP_PASSWORD|DATABASE_URL|TURNSTILE_SECRET_KEY)=?["']?\w{6,}/.test(html) || /postgres(ql)?:\/\/\w+:/.test(html)) fail(`${path}: possible secret exposed`);

  // headings
  const body = html.slice(html.indexOf('<body'));
  const headings = [...body.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  const h1s = headings.filter((h) => h === 1).length;
  if (h1s !== 1) fail(`${path}: ${h1s} <h1> elements`);
  if (headings[0] !== 1) warn(`${path}: first heading is h${headings[0]}`);
  for (let i = 1; i < headings.length; i++) if (headings[i] > headings[i - 1] + 1) warn(`${path}: heading jumps h${headings[i - 1]} → h${headings[i]}`);

  // images
  for (const img of body.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(img[0])) fail(`${path}: <img> without alt attribute`);

  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      if (data['@context'] !== 'https://schema.org') fail(`${path}: JSON-LD @context`);
      for (const node of data['@graph'] || [data]) {
        schemaTypes.add(node['@type']);
        if (/aggregateRating|review/i.test(JSON.stringify(node))) fail(`${path}: JSON-LD contains ratings/reviews`);
        if (node['@type'] === 'BreadcrumbList' && !node.itemListElement?.every((li) => li.item?.startsWith(PROD))) fail(`${path}: breadcrumb item URL`);
      }
    } catch (e) {
      fail(`${path}: invalid JSON-LD (${e.message})`);
    }
  }
  if (path !== '/' && !html.includes('"BreadcrumbList"')) fail(`${path}: missing BreadcrumbList`);
  if (path !== '/' && !html.includes('aria-label="Breadcrumb"')) fail(`${path}: missing visible breadcrumb`);

  // contact links
  if (!html.includes('href="https://wa.me/971525125623?text=')) fail(`${path}: no WhatsApp link`);
  if (!html.includes('href="tel:+971525125623"')) fail(`${path}: no tel: link`);

  for (const m of body.matchAll(/href="(\/[^"#?]*)/g)) internalLinks.add(m[1]);
}

for (const [t, paths] of titles) if (paths.length > 1) fail(`duplicate title "${t}" on ${paths.join(', ')}`);
for (const [d, paths] of descriptions) if (paths.length > 1) fail(`duplicate description on ${paths.join(', ')}`);

// internal links
for (const link of internalLinks) {
  if (link.startsWith('/_next/')) continue;
  const r = await fetch(BASE + link, { redirect: 'manual' });
  if (r.status >= 400) fail(`broken internal link ${link} → ${r.status}`);
  else if (r.status >= 300) warn(`internal link ${link} redirects (${r.status})`);
}

// OG images
for (const img of ogImages) {
  const r = await fetch(local(img));
  const buf = Buffer.from(await r.arrayBuffer());
  if (r.status !== 200 || !(r.headers.get('content-type') || '').startsWith('image/jpeg')) fail(`OG image ${img} → ${r.status}`);
  if (buf.length > 300 * 1024) warn(`OG image ${img} is ${(buf.length / 1024).toFixed(0)} KB (WhatsApp prefers < 300 KB)`);
}

for (const t of ['Organization', 'LocalBusiness', 'WebSite', 'WebPage', 'BreadcrumbList', 'Service', 'FAQPage', 'Article', 'CollectionPage', 'AboutPage', 'ContactPage']) {
  if (![...schemaTypes].includes(t)) fail(`schema type ${t} not found anywhere`);
}

// 404 + redirects + API
const nf = await get(BASE + '/this-page-does-not-exist');
if (nf.status !== 404) fail(`unknown URL returned ${nf.status}, expected 404`);
if (!/noindex/.test(meta(nf.text, 'robots') || '')) fail('404 page should be noindex');
const rd = await fetch(BASE + '/about-us', { redirect: 'manual' });
if (rd.status !== 308 || !rd.headers.get('location')?.endsWith('/about')) fail('/about-us redirect not working');
const api = await fetch(BASE + '/api/leads');
if (api.status !== 405) fail(`GET /api/leads returned ${api.status}`);

// analytics consistency: no consent UI / scripts unless tracking is configured
const home = (await get(BASE + '/')).text;
if (!home.includes('id="consent-defaults"') && home.includes('Cookie preferences</button>')) fail('cookie preferences shown although analytics is not configured');
if (/googletagmanager\.com\/(gtag|gtm)/.test(home)) fail('Google tag present in server HTML (must only load after consent)');

// security headers
const hdr = (await fetch(BASE + '/')).headers;
for (const h of ['content-security-policy', 'x-content-type-options', 'referrer-policy', 'permissions-policy']) if (!hdr.get(h)) fail(`missing header ${h}`);
if (hdr.get('x-powered-by')) fail('x-powered-by header exposed');

console.log(`\nAudited ${urls.length} sitemap URLs, ${internalLinks.size} internal links, ${ogImages.size} OG images.`);
console.log(`Schema types found: ${[...schemaTypes].join(', ')}`);
if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n - ${warnings.join('\n - ')}`);
if (errors.length) {
  console.log(`\nFAILED (${errors.length}):\n - ${errors.join('\n - ')}`);
  process.exit(1);
}
console.log('\n✅ SEO audit passed');
