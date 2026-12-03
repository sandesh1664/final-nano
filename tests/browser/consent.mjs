// Cookie-consent + GA4 behaviour test (real browser, Google requests intercepted — nothing leaves the machine).
//
// Needs a build with a GA ID. Use an isolated, LOCAL-ONLY test build (never deploy it):
//   NEXT_DIST_DIR=.next-analytics-test NEXT_PUBLIC_GA_MEASUREMENT_ID=G-LOCALTEST1 npx next build
//   NEXT_DIST_DIR=.next-analytics-test npx next start -p 3005
//   CHROME_PATH=/path/to/chrome node tests/browser/consent.mjs http://localhost:3005
import puppeteer from 'puppeteer-core';

const BASE = (process.argv[2] || 'http://localhost:3005').replace(/\/$/, '');
const results = [];
const check = (cond, msg) => results.push(`${cond ? '✅' : '❌'} ${msg}`);

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--single-process', '--no-zygote', '--disable-dev-shm-usage'],
});

async function newPage() {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  const google = [];
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const url = req.url();
    if (/googletagmanager\.com|google-analytics\.com/.test(url)) {
      google.push(url);
      return req.respond({ status: 200, contentType: 'application/javascript', body: '/* stubbed gtag.js */' });
    }
    if (url.startsWith('https://wa.me')) return req.respond({ status: 204, body: '' });
    req.continue();
  });
  // Reset to a brand-new visitor: no stored consent, no cookies.
  await page.goto(BASE + '/robots.txt');
  await page.evaluate(() => localStorage.clear());
  const client = await page.createCDPSession();
  await client.send('Network.clearBrowserCookies');
  return { page, google };
}
const dataLayer = (page) =>
  page.evaluate(() => (window.dataLayer || []).map((e) => (e && typeof e === 'object' && 'length' in e ? Array.from(e) : e)));
const events = (dl, name) => dl.filter((e) => Array.isArray(e) && e[0] === 'event' && e[1] === name);

// ---------- 1. First visit: banner, nothing loaded, defaults denied ----------
{
  const { page, google } = await newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  const banner = await page.$('[role=dialog][aria-labelledby]');
  check(!!banner, 'consent banner shown on first visit');
  const buttons = await page.$$eval('[role=dialog] button', (b) => b.map((x) => x.textContent.trim()));
  check(['Accept all', 'Reject optional cookies', 'Manage preferences'].every((t) => buttons.includes(t)), `banner offers: ${buttons.join(' | ')}`);
  check(google.length === 0, 'no Google script requested before consent');
  const dl = await dataLayer(page);
  const def = dl.find((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === 'default');
  check(def && def[2].analytics_storage === 'denied' && def[2].ad_storage === 'denied' && def[2].ad_user_data === 'denied', 'Consent Mode v2 defaults are all "denied"');
  check(events(dl, 'page_view').length === 0, 'no page_view sent before consent');
  const cookies = (await page.cookies()).map((c) => c.name);
  check(!cookies.some((c) => c.startsWith('_ga')), 'no _ga cookies before consent');

  // ---------- 2. Reject ----------
  await page.click('xpath/.//button[contains(., "Reject optional cookies")]');
  await new Promise((r) => setTimeout(r, 500));
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('nsfg_consent')));
  check(stored?.analytics === false && stored?.marketing === false, 'reject stores analytics=false, marketing=false');
  check(!(await page.$('[role=dialog][aria-labelledby]')), 'banner closes after reject');
  await page.goto(BASE + '/services', { waitUntil: 'networkidle0' });
  check(google.length === 0, 'still no Google requests after reject + navigation');
  check(!(await page.$('[role=dialog][aria-labelledby]')), 'banner not shown again after a choice');
  await page.close();
}

// ---------- 3. Manage preferences → analytics only ----------
{
  const { page, google } = await newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await page.click('xpath/.//button[contains(., "Manage preferences")]');
  const toggles = await page.$$('[role=dialog] input[type=checkbox]');
  check(toggles.length === 2, 'preferences show Analytics and Marketing toggles (necessary is always on)');
  await toggles[0].click();
  await page.click('xpath/.//button[contains(., "Save preferences")]');
  await page.waitForNetworkIdle();
  const dl = await dataLayer(page);
  const upd = dl.filter((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === 'update').pop();
  check(upd?.[2].analytics_storage === 'granted' && upd?.[2].ad_storage === 'denied', 'custom choice: analytics granted, ads denied');
  check(google.some((u) => u.includes('gtag/js?id=G-LOCALTEST1')), 'gtag.js loads only after analytics consent');
  await page.close();
}

// ---------- 4. Accept all → page views, events, no duplicates, no PII ----------
{
  const { page, google } = await newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await page.click('xpath/.//button[contains(., "Accept all")]');
  await page.waitForNetworkIdle();
  let dl = await dataLayer(page);
  const config = dl.find((e) => Array.isArray(e) && e[0] === 'config');
  check(config?.[1] === 'G-LOCALTEST1' && config[2].send_page_view === false, 'GA4 config sets send_page_view:false (manual page views → no duplicates)');
  check(events(dl, 'page_view').length === 1, `exactly one page_view on first page (got ${events(dl, 'page_view').length})`);
  check(google.filter((u) => u.includes('gtag/js')).length === 1, 'gtag.js loaded exactly once');

  // client-side navigation
  await page.click('#services a[href="/services"]'); // Next.js <Link> → client-side navigation
  await page.waitForFunction(() => location.pathname === '/services');
  await new Promise((r) => setTimeout(r, 600));
  dl = await dataLayer(page);
  const pvs = events(dl, 'page_view').map((e) => e[2].page_path);
  check(JSON.stringify(pvs) === JSON.stringify(['/', '/services']), `one page_view per route: ${pvs.join(', ')}`);

  // service_view
  await page.goto(BASE + '/services/sofa-cleaning', { waitUntil: 'networkidle0' });
  dl = await dataLayer(page);
  const sv = events(dl, 'service_view')[0];
  check(sv?.[2].service_name === 'sofa-cleaning', 'service_view with service_name');

  // whatsapp + phone clicks (navigation stubbed)
  await page.$eval('a[data-cta-location="service_hero"]', (a) => a.removeAttribute('target'));
  await page.evaluate(() => document.querySelector('a[data-cta-location="service_hero"]').addEventListener('click', (e) => e.preventDefault()));
  await page.click('a[data-cta-location="service_hero"]');
  await page.evaluate(() => {
    const a = document.querySelector('a[href^="tel:"]');
    a.addEventListener('click', (e) => e.preventDefault());
    a.click();
  });
  dl = await dataLayer(page);
  const wa = events(dl, 'whatsapp_click')[0];
  check(wa?.[2].button_location === 'service_hero' && wa?.[2].service_name === 'sofa-cleaning', `whatsapp_click → ${JSON.stringify(wa?.[2])}`);
  check(events(dl, 'phone_click').length === 1, 'phone_click tracked');

  // location_view
  await page.goto(BASE + '/areas/sharjah', { waitUntil: 'networkidle0' });
  dl = await dataLayer(page);
  check(events(dl, 'location_view')[0]?.[2].location === 'Sharjah', 'location_view with location');

  // form events
  await page.goto(BASE + '/#contact', { waitUntil: 'networkidle0' });
  const f = 'form[aria-labelledby]';
  await page.type(`${f} input[name=name]`, 'Privacy Probe');
  await page.type(`${f} input[name=phone]`, '0509998877');
  await page.type(`${f} input[name=email]`, 'probe@example.com');
  await page.select(`${f} select[name=city]`, 'Dubai');
  await page.select(`${f} select[name=service]`, 'mattress-cleaning');
  await page.type(`${f} textarea[name=details]`, 'secret message content');
  await page.click(`${f} input[name=consent]`);
  await new Promise((r) => setTimeout(r, 3200));
  await page.click(`${f} button[type=submit]`);
  await page.waitForSelector('[role=status], [role=alert]', { timeout: 15000 });
  dl = await dataLayer(page);
  const names = ['contact_form_start', 'contact_form_submit'].map((n) => events(dl, n).length);
  check(names.every((n) => n === 1), 'contact_form_start and contact_form_submit tracked once each');
  const outcome = events(dl, 'contact_form_success').length + events(dl, 'contact_form_error').length;
  check(outcome === 1, `form outcome event tracked (${events(dl, 'contact_form_success').length ? 'contact_form_success + quote_request' : 'contact_form_error'})`);
  const serialized = JSON.stringify(dl);
  check(!/Privacy Probe|0509998877|probe@example\.com|secret message/.test(serialized), 'NO name, phone, email or message in the dataLayer');
  check(!google.some((u) => /Privacy|0509998877|probe%40|secret/.test(u)), 'NO personal data in any Google request URL');

  // ---------- 5. Withdraw consent via footer ----------
  await page.click('footer button');
  await page.waitForSelector('[role=dialog] input[type=checkbox]');
  await page.click('xpath/.//button[contains(., "Reject optional cookies")]');
  await page.waitForNavigation({ waitUntil: 'networkidle0' });
  const before = google.length;
  await page.goto(BASE + '/faq', { waitUntil: 'networkidle0' });
  check(google.length === before, 'after withdrawing consent the page reloads and Google is no longer loaded');
  await page.close();
}

await browser.close();
console.log(results.join('\n'));
if (results.some((r) => r.startsWith('❌'))) process.exit(1);
