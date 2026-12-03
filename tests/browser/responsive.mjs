// Responsive layout test for the one-page homepage at every required viewport.
//   CHROME_PATH=/path/to/chrome node tests/browser/responsive.mjs [baseUrl]
//
// For each viewport it checks:
//   - no horizontal page overflow, and lists any visible element extending past the viewport
//   - announcement bar fits on one line and nothing in it is clipped
//   - header layout: desktop nav ≥1280px, hamburger below; header controls do not overlap
//   - hero headline and CTAs are fully visible, not overlapping, and "Get a free quote" is above the fold
//   - before/after slider keeps its 3:2 ratio, both images fill it, handle stays inside it
//   - services panel, process steps and coverage list stay inside the viewport
//   - the floating WhatsApp button is hidden while the contact form is on screen and never
//     overlaps form controls, the submit button or the footer
//   - every visible interactive element is ≥ 24×24 CSS px (WCAG 2.2 target-size minimum)
// It also runs the slider's keyboard, mouse-drag and touch-tap interactions once.
// Screenshots go to .data/responsive/, results to .data/responsive/results.json.
import puppeteer from 'puppeteer-core';
import { mkdir, writeFile } from 'node:fs/promises';

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const VIEWPORTS = [
  [320, 640],
  [360, 740],
  [375, 667],
  [390, 844],
  [414, 896],
  [430, 932],
  [600, 960],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 800],
  [1366, 768],
  [1440, 900],
  [1600, 900],
  [1920, 1080],
  [2560, 1440],
];
const OUT = '.data/responsive';
await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--single-process', '--no-zygote', '--disable-dev-shm-usage', '--hide-scrollbars'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

// Pre-accept nothing: the consent banner (only shown when analytics IDs are configured) would otherwise be measured too.
const results = [];

for (const [width, height] of VIEWPORTS) {
  const mobile = width < 768;
  await page.setViewport({ width, height, isMobile: mobile, hasTouch: width < 1024, deviceScaleFactor: 1 });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  // Measurements need instant scrolling (the site itself scrolls smoothly).
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  const issues = [];

  // ── Static layout checks at the top of the page ──
  const top = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const r = (el) => el && el.getBoundingClientRect();
    const overlap = (a, b) => a && b && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
    const visible = (el) => {
      const s = getComputedStyle(el);
      const b = el.getBoundingClientRect();
      return s.display !== 'none' && s.visibility !== 'hidden' && b.width > 0 && b.height > 0 && !el.closest('[hidden],[aria-hidden="true"]');
    };
    const out = { vw, scrollW: document.documentElement.scrollWidth };

    // elements sticking out horizontally (ignore ones inside an intentional horizontal scroller or overflow-hidden parent)
    const clippedByAncestor = (el) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (s.overflowX !== 'visible' || s.overflow === 'hidden' || s.clipPath !== 'none') return true;
      }
      return false;
    };
    out.wide = [...document.querySelectorAll('body *')]
      .filter((el) => visible(el) && !clippedByAncestor(el))
      .filter((el) => { const b = el.getBoundingClientRect(); return b.right > vw + 1 || b.left < -1; })
      .slice(0, 6)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 3).join('.')} (${Math.round(el.getBoundingClientRect().left)}→${Math.round(el.getBoundingClientRect().right)})`);

    // announcement bar
    const bar = document.querySelector('body > div.relative.z-\\[51\\]');
    const barText = bar?.querySelector('p');
    out.bar = { h: r(bar)?.height, textOverflow: barText ? barText.scrollWidth - barText.clientWidth : null, textRight: r(barText)?.right };

    // header
    const header = document.querySelector('header');
    out.headerH = r(header)?.height;
    const nav = header?.querySelector('nav[aria-label]');
    out.desktopNav = nav ? visible(nav) : false;
    const burger = header?.querySelector('button[aria-haspopup="dialog"], button[aria-controls]');
    out.burger = burger ? visible(burger) : false;
    const headerItems = [...(header?.querySelectorAll('a, button') || [])].filter(visible).map((el) => ({ t: el.textContent.trim().slice(0, 20) || el.getAttribute('aria-label'), b: el.getBoundingClientRect() }));
    out.headerOverlaps = [];
    for (let i = 0; i < headerItems.length; i++)
      for (let j = i + 1; j < headerItems.length; j++) {
        const a = headerItems[i], b = headerItems[j];
        // only siblings in different groups matter; nested elements contain each other
        if (overlap(a.b, b.b) && !(a.b.left <= b.b.left && a.b.right >= b.b.right && a.b.top <= b.b.top && a.b.bottom >= b.b.bottom) && !(b.b.left <= a.b.left && b.b.right >= a.b.right && b.b.top <= a.b.top && b.b.bottom >= a.b.bottom))
          out.headerOverlaps.push(`${a.t} × ${b.t}`);
      }
    out.headerRight = Math.max(0, ...headerItems.map((x) => x.b.right));

    // hero
    const h1 = document.querySelector('#home h1');
    const ctas = [...document.querySelectorAll('#home .btn-gold, #home .btn-outline-light')].map(r);
    out.hero = {
      h1: r(h1) && { left: r(h1).left, right: r(h1).right, top: r(h1).top + scrollY },
      h1Overflow: h1 ? h1.scrollWidth - h1.clientWidth : 0,
      ctasInside: ctas.every((b) => b.left >= 0 && b.right <= vw + 0.5),
      ctaOverlap: ctas.length === 2 && overlap(ctas[0], ctas[1]),
      ctaAboveFold: ctas.length > 0 && ctas[0].bottom <= window.innerHeight,
      heroH: r(document.querySelector('#home'))?.height,
    };
    return out;
  });

  if (top.scrollW > top.vw + 1) issues.push(`horizontal overflow +${top.scrollW - top.vw}px`);
  if (top.wide.length) issues.push(`elements outside viewport: ${top.wide.join('; ')}`);
  if (!top.bar.h || top.bar.h > 46) issues.push(`announcement bar height ${top.bar.h}px (wrapped?)`);
  if (top.bar.textOverflow > 1 || top.bar.textRight > top.vw) issues.push('announcement text clipped');
  if (top.headerH < 72 || top.headerH > 73) issues.push(`header height ${top.headerH}px`); // 72px bar + 1px border
  if (width >= 1280 && !top.desktopNav) issues.push('desktop nav hidden at ≥1280px');
  if (width < 1280 && top.desktopNav) issues.push('desktop nav visible below 1280px');
  if (width < 1280 && !top.burger) issues.push('menu button missing');
  if (top.headerOverlaps.length) issues.push(`header overlap: ${top.headerOverlaps.join(', ')}`);
  if (top.headerRight > top.vw + 0.5) issues.push('header controls overflow');
  if (!top.hero.h1 || top.hero.h1.right > top.vw || top.hero.h1Overflow > 1) issues.push('hero headline clipped');
  if (!top.hero.ctasInside) issues.push('hero CTA outside viewport');
  if (top.hero.ctaOverlap) issues.push('hero CTAs overlap');
  if (!top.hero.ctaAboveFold) issues.push('primary hero CTA is below the fold');

  await page.screenshot({ path: `${OUT}/${width}-hero.jpg`, type: 'jpeg', quality: 70 });

  // ── Mobile menu opens and fits (below xl) ──
  if (width < 1280) {
    const menu = await page.evaluate(async () => {
      const btn = [...document.querySelectorAll('header button')].find((b) => getComputedStyle(b).display !== 'none' && b.getAttribute('aria-expanded') !== null);
      if (!btn) return { ok: false, why: 'no button' };
      btn.click();
      await new Promise((r) => setTimeout(r, 450));
      const dlg = document.querySelector('[role="dialog"]');
      if (!dlg) return { ok: false, why: 'no dialog' };
      const links = [...dlg.querySelectorAll('a')];
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const outside = links.filter((a) => { const b = a.getBoundingClientRect(); return b.right > vw + 0.5 || b.left < 0; }).length;
      const scrollable = dlg.scrollHeight > dlg.clientHeight ? getComputedStyle(dlg).overflowY : 'fits';
      const lastBottom = Math.max(...links.map((a) => a.getBoundingClientRect().bottom));
      const reachable = lastBottom <= vh + 1 || scrollable === 'auto' || scrollable === 'scroll' || [...dlg.querySelectorAll('*')].some((el) => ['auto', 'scroll'].includes(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight);
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await new Promise((r) => setTimeout(r, 350));
      return { ok: outside === 0 && reachable, links: links.length, outside, reachable, closed: !document.querySelector('[role="dialog"]') || btn.getAttribute('aria-expanded') === 'false' };
    });
    if (!menu.ok) issues.push(`mobile menu problem: ${JSON.stringify(menu)}`);
    if (menu.ok && !menu.closed) issues.push('mobile menu did not close on Escape');
  }

  // ── Before / after slider ──
  await page.evaluate(() => document.getElementById('before-after').scrollIntoView({ block: 'start' }));
  await new Promise((r) => setTimeout(r, 400));
  const ba = await page.evaluate(() => {
    const box = document.querySelector('[data-compare]');
    const b = box.getBoundingClientRect();
    const imgs = [...box.querySelectorAll('img')].map((i) => i.getBoundingClientRect());
    const handle = box.querySelector('[role="slider"]').getBoundingClientRect();
    const tabs = document.querySelector('[role="tablist"]');
    const vw = document.documentElement.clientWidth;
    return {
      ratio: b.width / b.height,
      inside: b.left >= -0.5 && b.right <= vw + 0.5,
      imgsFill: imgs.every((i) => Math.abs(i.width - b.width) < 1.5 && Math.abs(i.height - b.height) < 1.5),
      handleInside: handle.left >= b.left - handle.width / 2 - 1 && handle.right <= b.right + handle.width / 2 + 1 && handle.top >= b.top && handle.bottom <= b.bottom,
      handleSize: Math.round(handle.width),
      tabsScrollable: tabs.parentElement.scrollWidth > tabs.parentElement.clientWidth,
      labelInBox: [...box.querySelectorAll('span.rounded-full')].every((s) => { const r = s.getBoundingClientRect(); return r.left >= b.left && r.right <= b.right; }),
    };
  });
  if (Math.abs(ba.ratio - 1.5) > 0.02) issues.push(`slider ratio ${ba.ratio.toFixed(3)} (expected 1.5)`);
  if (!ba.inside) issues.push('slider outside viewport');
  if (!ba.imgsFill) issues.push('slider images do not fill the frame');
  if (!ba.handleInside) issues.push('slider handle outside frame');
  if (ba.handleSize < 44) issues.push(`slider handle only ${ba.handleSize}px`);
  if (!ba.labelInBox) issues.push('before/after labels clipped');
  await page.screenshot({ path: `${OUT}/${width}-before-after.jpg`, type: 'jpeg', quality: 70 });

  // ── Sections stay inside the viewport ──
  for (const id of ['about', 'services', 'process', 'coverage', 'contact']) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: 'start' }), id);
    await new Promise((r) => setTimeout(r, 150));
    const o = await page.evaluate((i) => {
      const vw = document.documentElement.clientWidth;
      const sec = document.getElementById(i);
      const bad = [...sec.querySelectorAll('h2,h3,p,a,button,img,svg,input,select,textarea,li')]
        .filter((el) => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.display !== 'none' && b.width > 0 && !el.closest('[hidden]') && !el.closest('[aria-hidden="true"]') && (b.right > vw + 0.5 || b.left < -0.5); })
        .map((el) => el.tagName.toLowerCase() + ':' + (el.textContent || el.getAttribute('alt') || '').trim().slice(0, 30));
      // text overflowing its own box (e.g. long words)
      const textOverflow = [...sec.querySelectorAll('h2,h3,p,a,label')].filter((el) => el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX === 'visible' && el.clientWidth > 0).map((el) => el.textContent.trim().slice(0, 30));
      return { bad: bad.slice(0, 5), textOverflow: textOverflow.slice(0, 5) };
    }, id);
    if (o.bad.length) issues.push(`#${id}: outside viewport → ${o.bad.join(', ')}`);
    if (o.textOverflow.length) issues.push(`#${id}: text overflows box → ${o.textOverflow.join(', ')}`);
    if (['services', 'process', 'coverage'].includes(id)) await page.screenshot({ path: `${OUT}/${width}-${id}.jpg`, type: 'jpeg', quality: 70 });
  }

  // ── Floating WhatsApp vs. form controls / footer ──
  const fab = await page.evaluate(async () => {
    const vis = (el) => el && getComputedStyle(el).opacity !== '0' && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0;
    const fabEl = () => document.querySelector('[data-floating-whatsapp]') || [...document.querySelectorAll('a[href^="https://wa.me"]')].find((a) => getComputedStyle(a).position === 'fixed' || getComputedStyle(a.parentElement).position === 'fixed');
    const overlap = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const results = {};
    // 1) sweep the whole page one viewport at a time: whenever the button is visible it must not
    //    cover any visible control (links, buttons, slider, tabs, form fields).
    results.visibleMidPage = false;
    results.coversMidPage = [];
    const max = document.documentElement.scrollHeight - innerHeight;
    for (let y = 0; y <= max; y += Math.round(innerHeight * 0.5)) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 420));
      const f = fabEl();
      if (!vis(f)) continue;
      results.visibleMidPage = true;
      const fb = f.getBoundingClientRect();
      for (const c of document.querySelectorAll('a[href], button, input, select, textarea, [role="slider"], [role="tab"]')) {
        if (c === f || f.contains(c)) continue;
        const cb = c.getBoundingClientRect();
        const cs = getComputedStyle(c);
        if (cb.width === 0 || cs.visibility === 'hidden' || c.closest('[hidden]') || c.closest('[aria-hidden="true"]') || c.closest('[role="dialog"]')) continue;
        // per-line boxes (wrapped inline links), counted only when the overlap exceeds 2px each way
        const hit = [...c.getClientRects()].some((r) => Math.min(fb.right, r.right) - Math.max(fb.left, r.left) > 2 && Math.min(fb.bottom, r.bottom) - Math.max(fb.top, r.top) > 2);
        if (hit) results.coversMidPage.push(`${(c.textContent || c.getAttribute('aria-label') || c.name || c.tagName).trim().slice(0, 25)}@${y}`);
      }
    }
    results.coversMidPage = [...new Set(results.coversMidPage)];
    // 2) at the submit button
    const submit = document.querySelector('#quote button[type="submit"]');
    submit.scrollIntoView({ block: 'end' });
    await new Promise((r) => setTimeout(r, 700));
    const f2 = fabEl();
    const fields = [...document.querySelectorAll('#quote input, #quote select, #quote textarea, #quote button')].filter((el) => el.type !== 'hidden' && el.getBoundingClientRect().width > 0);
    results.coversForm = f2 && vis(f2) ? fields.filter((c) => overlap(f2.getBoundingClientRect(), c.getBoundingClientRect())).map((c) => c.name || c.type) : [];
    results.hiddenAtForm = !vis(f2);
    // 3) focus a field (keyboard / on-screen keyboard)
    document.querySelector('#quote input[name="name"]').focus({ preventScroll: true });
    await new Promise((r) => setTimeout(r, 400));
    results.hiddenOnFocus = !vis(fabEl());
    document.activeElement.blur();
    // 4) footer
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 700));
    results.hiddenAtFooter = !vis(fabEl());
    return results;
  });
  if (!fab.visibleMidPage) issues.push('floating WhatsApp not visible mid-page');
  if (fab.coversMidPage.length) issues.push(`floating WhatsApp covers: ${fab.coversMidPage.join(', ')}`);
  if (fab.coversForm.length) issues.push(`floating WhatsApp covers form controls: ${fab.coversForm.join(', ')}`);
  if (!fab.hiddenOnFocus) issues.push('floating WhatsApp visible while a form field has focus');
  if (!fab.hiddenAtFooter) issues.push('floating WhatsApp visible over footer');
  await page.screenshot({ path: `${OUT}/${width}-footer.jpg`, type: 'jpeg', quality: 70 });

  // ── Target size across the whole page ──
  const small = await page.evaluate(() =>
    [...document.querySelectorAll('a[href], button, input, select, textarea, [role="slider"], [role="tab"]')]
      .filter((el) => {
        const s = getComputedStyle(el);
        const b = el.getBoundingClientRect();
        if (s.display === 'none' || s.visibility === 'hidden' || b.width === 0 || el.closest('[hidden]') || el.closest('[aria-hidden="true"]')) return false;
        if (el.type === 'hidden' || el.classList.contains('sr-only') || el.closest('.sr-only')) return false;
        // inline links inside running text are exempt (WCAG 2.5.8 "inline" exception)
        if (el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p, li, dd, figcaption, label')) return false;
        return b.width < 24 || b.height < 24;
      })
      .map((el) => `${el.tagName.toLowerCase()}:${(el.textContent || el.getAttribute('aria-label') || el.name || '').trim().slice(0, 24)} ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`)
      .slice(0, 8),
  );
  if (small.length) issues.push(`targets < 24px: ${small.join('; ')}`);

  results.push({ viewport: `${width}×${height}`, width, height, ok: issues.length === 0, issues, heroHeight: Math.round(top.hero.heroH), tabsScroll: ba.tabsScrollable });
  console.log(`${issues.length ? '❌' : '✅'} ${width}×${height}${issues.length ? '\n   - ' + issues.join('\n   - ') : ''}`);
}

/** Wait until smooth scrolling has finished (scrollY stable for 300 ms, max 5 s). */
async function settle(p) {
  await p.evaluate(async () => {
    let last = -1, stable = 0;
    for (let i = 0; i < 100 && stable < 6; i++) {
      await new Promise((r) => setTimeout(r, 50));
      stable = scrollY === last ? stable + 1 : 0;
      last = scrollY;
    }
  });
}

// ── Slider interactions (once, at 1280 and 390) ──
const interactions = [];
{
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(BASE + '/#before-after', { waitUntil: 'networkidle0' });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  const handle = await page.$('[role="slider"]');
  await handle.evaluate((e) => e.closest('[data-compare]').scrollIntoView({ block: 'center' }));
  await handle.focus();
  const v0 = await handle.evaluate((e) => +e.getAttribute('aria-valuenow'));
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  const v1 = await handle.evaluate((e) => +e.getAttribute('aria-valuenow'));
  await page.keyboard.press('End');
  const v2 = await handle.evaluate((e) => +e.getAttribute('aria-valuenow'));
  await page.keyboard.press('Home');
  const v3 = await handle.evaluate((e) => +e.getAttribute('aria-valuenow'));
  interactions.push({ test: 'keyboard (←, End, Home)', ok: v0 === 50 && v1 === 46 && v2 === 100 && v3 === 0, detail: `${v0}→${v1}→${v2}→${v3}` });

  const box = await (await page.$('[data-compare]')).boundingBox();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.5, { steps: 8 });
  await page.mouse.up();
  const v4 = await handle.evaluate((e) => +e.getAttribute('aria-valuenow'));
  interactions.push({ test: 'mouse drag to 20%', ok: Math.abs(v4 - 20) <= 1, detail: `valuenow=${v4}` });

  // tabs: arrow-key navigation switches the comparison
  const firstTab = await page.$('[role="tab"]');
  await firstTab.focus();
  await page.keyboard.press('ArrowRight');
  const sel = await page.evaluate(() => document.activeElement.textContent + '|' + document.querySelector('[data-compare] img').getAttribute('src'));
  interactions.push({ test: 'tab arrow-key navigation', ok: sel.startsWith('Mattress|') && sel.includes('mattress'), detail: sel });

  // service accordion → prefill flow
  await page.goto(BASE + '/#services', { waitUntil: 'networkidle0' });
  await page.click('#svc-btn-carpet-cleaning');
  await page.evaluate(() => document.querySelector('#svc-panel-carpet-cleaning a[href="/#quote"]').click());
  await settle(page);
  const pre = await page.evaluate(() => ({ service: document.querySelector('#quote select[name="service"]').value, hash: location.hash, quoteTop: Math.round(document.getElementById('quote').getBoundingClientRect().top) }));
  interactions.push({ test: 'service CTA scrolls to form and preselects service', ok: pre.service === 'carpet-cleaning' && pre.hash === '#quote' && pre.quoteTop >= 60 && pre.quoteTop <= 140, detail: JSON.stringify(pre) });

  // nav anchor offset: section title not hidden under the sticky header
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  const offsets = [];
  for (const id of ['about', 'services', 'before-after', 'process', 'coverage', 'contact']) {
    await page.evaluate((i) => document.querySelector(`header a[href="/#${i}"]`).click(), id);
    await settle(page);
    offsets.push(await page.evaluate((i) => [i, Math.round(document.getElementById(i).getBoundingClientRect().top), document.querySelector(`header a[aria-current]`)?.getAttribute('href')], id));
  }
  interactions.push({ test: 'nav anchors land below the 72px header and update aria-current', ok: offsets.every(([i, t, cur]) => t >= 60 && t <= 90 && cur === `/#${i}`), detail: offsets.map((o) => o.join(':')).join(' ') });

  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(BASE + '/#before-after', { waitUntil: 'networkidle0' });
  const box2 = await (await page.$('[data-compare]')).boundingBox();
  await page.touchscreen.tap(box2.x + box2.width * 0.75, box2.y + box2.height * 0.5);
  await new Promise((r) => setTimeout(r, 150));
  const v5 = await page.$eval('[role="slider"]', (e) => +e.getAttribute('aria-valuenow'));
  interactions.push({ test: 'touch tap moves divider (390px)', ok: Math.abs(v5 - 75) <= 2, detail: `valuenow=${v5}` });
  await page.$eval('[data-compare]', (e) => e.scrollIntoView({ block: 'center' }));
  await page.screenshot({ path: `${OUT}/390-slider-tapped.jpg`, type: 'jpeg', quality: 70 });
}
for (const i of interactions) console.log(`${i.ok ? '✅' : '❌'} ${i.test} — ${i.detail}`);
if (errors.length) console.log(`❌ console/page errors:\n   ${[...new Set(errors)].join('\n   ')}`);
else console.log('✅ no console or page errors');

await writeFile(`${OUT}/results.json`, JSON.stringify({ base: BASE, date: new Date().toISOString(), results, interactions, errors: [...new Set(errors)] }, null, 2));
await browser.close();
const failed = results.filter((r) => !r.ok).length + interactions.filter((i) => !i.ok).length + (errors.length ? 1 : 0);
console.log(`\n${failed ? `❌ ${failed} failing check group(s)` : '✅ all viewports and interactions passed'}`);
process.exit(failed ? 1 : 0);
