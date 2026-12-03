// Real-browser smoke tests (Puppeteer + any Chrome/Chromium).
//   CHROME_PATH=/path/to/chrome node tests/browser/smoke.mjs [baseUrl]
// Checks: console/page errors on every sitemap page, mobile horizontal overflow, mobile menu
// keyboard behaviour, WhatsApp/tel/mailto links, quotation form validation + successful submission.
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const PROD = 'https://nanoshieldfabricglow.com';
const results = [];
const ok = (m) => results.push(`✅ ${m}`);
const bad = (m) => results.push(`❌ ${m}`);

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--single-process', '--no-zygote', '--disable-dev-shm-usage'],
});
await mkdir('.data/screenshots', { recursive: true });

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(PROD, '') || '/');

// 1. Console errors + mobile overflow on every page
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const problems = [];
page.on('console', (m) => m.type() === 'error' && problems.push(`${page.url()} console: ${m.text()}`));
page.on('pageerror', (e) => problems.push(`${page.url()} pageerror: ${e.message}`));
page.on('requestfailed', (r) => !r.url().startsWith('https://wa.me') && problems.push(`${page.url()} failed: ${r.url()} ${r.failure()?.errorText}`));
page.on('response', (r) => r.status() >= 400 && r.url().startsWith(BASE) && problems.push(`${page.url()} HTTP ${r.status()}: ${r.url()}`));
const overflow = [];
for (const p of paths) {
  await page.goto(BASE + p, { waitUntil: 'networkidle0' });
  const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (o > 1) overflow.push(`${p} (+${o}px)`);
}
problems.length ? bad(`console/network errors:\n   ${problems.join('\n   ')}`) : ok(`no console errors or failed requests on ${paths.length} pages (mobile)`);
overflow.length ? bad(`horizontal overflow on mobile: ${overflow.join(', ')}`) : ok('no horizontal overflow at 390px on any page');

// 2. Mobile screenshots
for (const p of ['/', '/services/sofa-cleaning', '/services/curtain-cleaning', '/areas/dubai']) {
  await page.goto(BASE + p, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: `.data/screenshots/mobile${p.replace(/\//g, '_') || '_home'}.png` });
}
ok('mobile screenshots saved to .data/screenshots/');

// 3. Mobile menu: open, focus moves in, Escape closes and returns focus
await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
await page.click('button[aria-controls="mobile-menu"]');
const opened = await page.$eval('button[aria-controls="mobile-menu"]', (b) => b.getAttribute('aria-expanded'));
const focusInMenu = await page.evaluate(() => !!document.activeElement?.closest('#mobile-menu'));
await page.keyboard.press('Escape');
await new Promise((r) => setTimeout(r, 150)); // focus is restored on the next animation frame
const closed = await page.evaluate(() => !document.getElementById('mobile-menu') && document.activeElement?.getAttribute('aria-controls') === 'mobile-menu');
opened === 'true' && focusInMenu && closed ? ok('mobile menu: aria-expanded, focus management and Escape work') : bad(`mobile menu (opened=${opened}, focusIn=${focusInMenu}, closed=${closed})`);

// 4. Contact links
const links = await page.$$eval('a', (as) => as.map((a) => a.getAttribute('href')));
const wa = links.filter((h) => h?.startsWith('https://wa.me/971525125623?text='));
wa.length >= 4 &&
['tel:+971525125623', 'tel:+971521202908', 'mailto:info@nanoshieldfabricglow.com', 'mailto:sandeshjoshi2020@gmail.com'].every((h) => links.includes(h))
  ? ok(`${wa.length} WhatsApp links, both tel: numbers and both mailto: addresses present on the homepage`)
  : bad('contact links missing');
const waText = decodeURIComponent(wa[0].split('text=')[1]);
waText.startsWith('Hello Nano Shield') ? ok(`WhatsApp prefill decodes correctly: "${waText.slice(0, 70)}…"`) : bad('WhatsApp prefill');

// 5. Desktop form: client validation, then successful submission through the UI
const d = await browser.newPage();
await d.setViewport({ width: 1366, height: 900 });
await d.goto(BASE + '/#contact', { waitUntil: 'networkidle0' });
const form = 'form[aria-labelledby]';
await d.click(`${form} button[type=submit]`);
await d.waitForSelector(`${form} [role=alert]`);
const invalid = await d.$$eval(`${form} [aria-invalid=true]`, (els) => els.map((e) => e.getAttribute('name')));
['name', 'phone', 'city', 'service', 'consent'].every((n) => invalid.includes(n)) ? ok(`client validation flags: ${invalid.join(', ')}`) : bad(`client validation: ${invalid}`);
const focusedAlert = await d.evaluate(() => document.activeElement?.getAttribute('role'));
focusedAlert === 'alert' ? ok('error summary receives focus (screen-reader friendly)') : bad('error summary focus');

await d.type(`${form} input[name=name]`, 'Browser Test');
await d.type(`${form} input[name=phone]`, '0501112233');
await d.type(`${form} input[name=email]`, 'browser@example.com');
await d.select(`${form} select[name=city]`, 'Abu Dhabi');
await d.select(`${form} select[name=service]`, 'carpet-cleaning');
await d.type(`${form} input[name=surface]`, 'Wool rug');
await d.type(`${form} input[name=quantity]`, '2 rugs, 3x2 m');
await d.type(`${form} textarea[name=details]`, 'Automated browser test — please ignore.');
await d.click(`${form} input[name=consent]`);
await new Promise((r) => setTimeout(r, 3200)); // respect the minimum fill time
await d.click(`${form} button[type=submit]`);
await d.waitForSelector('[role=status]', { timeout: 15000 });
const success = await d.$eval('[role=status]', (el) => el.textContent);
const ref = success.match(/NSF-\d{6}-[A-Z2-9]{6}/)?.[0];
const followUp = await d.$eval('[role=status] a[href^="https://wa.me"]', (a) => a.href);
ref && decodeURIComponent(followUp).includes(ref) ? ok(`form submitted via UI → success message, reference ${ref}, WhatsApp follow-up includes reference`) : bad('form success');
await d.screenshot({ path: '.data/screenshots/desktop_contact_success.png' });

// 5b. Legacy URLs redirect into the one-page sections
for (const [from, to] of [['/contact', '/#contact'], ['/about', '/#about'], ['/get-a-quote', '/#quote']]) {
  const r = await fetch(BASE + from, { redirect: 'manual' });
  r.status === 308 && r.headers.get('location')?.endsWith(to) ? ok(`${from} → 308 ${to}`) : bad(`${from} redirect (${r.status} ${r.headers.get('location')})`);
}

// 6. Desktop homepage screenshot
await d.goto(BASE + '/', { waitUntil: 'networkidle0' });
await d.screenshot({ path: '.data/screenshots/desktop_home.png' });

// 7. Keyboard: skip link is first focusable element
await d.keyboard.press('Tab');
const skip = await d.evaluate(() => document.activeElement?.textContent);
skip?.includes('Skip to main content') ? ok('skip link is the first Tab stop') : bad(`first tab stop: ${skip}`);

await browser.close();
console.log(results.join('\n'));
if (results.some((r) => r.startsWith('❌'))) process.exit(1);
