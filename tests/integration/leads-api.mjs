// End-to-end test of POST /api/leads against a running server.
//   node tests/integration/leads-api.mjs [baseUrl]
// Expects the server to have at least one delivery channel configured (see SEO_LAUNCH_GUIDE.md §11).
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
let ipCounter = 10;
const results = [];

function form(overrides = {}, { photo } = {}) {
  const fd = new FormData();
  const fields = {
    name: 'Test Customer', phone: '050 000 0000', email: 'customer@example.com', city: 'Dubai', cityOther: '',
    service: 'sofa-cleaning', surface: 'Velvet', quantity: '3-seater', preferredDate: '', details: 'Integration test — please ignore.',
    consent: 'on', company_website: '', startedAt: String(Date.now() - 8000), ...overrides,
  };
  for (const [k, v] of Object.entries(fields)) fd.set(k, v);
  if (photo) fd.append('photos', new Blob([photo.data], { type: photo.type }), photo.name);
  return fd;
}

async function post(body, headers = {}) {
  const res = await fetch(`${BASE}/api/leads`, { method: 'POST', body, headers: { 'x-forwarded-for': `198.51.100.${ipCounter++}`, ...headers } });
  return { status: res.status, headers: res.headers, json: await res.json().catch(() => ({})) };
}

async function check(name, fn) {
  try {
    await fn();
    results.push(`✅ ${name}`);
  } catch (e) {
    results.push(`❌ ${name}: ${e.message}`);
  }
}

let lastReference = '';
await check('valid enquiry with photo → 201 + reference + WhatsApp follow-up', async () => {
  const jpg = await readFile('public/images/kitchen-tiles.jpg');
  const r = await post(form({}, { photo: { data: jpg, type: 'image/jpeg', name: 'tiles.jpg' } }));
  assert.equal(r.status, 201, JSON.stringify(r.json));
  assert.equal(r.json.ok, true);
  assert.match(r.json.reference, /^NSF-\d{6}-[A-Z2-9]{6}$/);
  assert.ok(r.json.whatsappUrl.startsWith('https://wa.me/971525125623?text='));
  assert.ok(decodeURIComponent(r.json.whatsappUrl).includes(r.json.reference));
  assert.equal(r.headers.get('cache-control'), 'no-store');
  console.log('   reference:', r.json.reference, '| acknowledgementSent:', r.json.acknowledgementSent);
  lastReference = r.json.reference;
});

// Optional: verify the notification e-mail reached every expected recipient when the server
// sends through the local SMTP catcher (scripts/dev-smtp-catcher.mjs writes .data/mail/*.eml).
//   EXPECT_RECIPIENTS=info@nanoshieldfabricglow.com,sandeshjoshi2020@gmail.com npm run test:integration
if (process.env.EXPECT_RECIPIENTS) {
  await check(`notification delivered to ${process.env.EXPECT_RECIPIENTS}`, async () => {
    const { readdir } = await import('node:fs/promises');
    const { simpleParser } = await import('mailparser');
    await new Promise((r) => setTimeout(r, 800));
    const files = (await readdir('.data/mail')).filter((f) => f.endsWith('.eml')).sort().reverse().slice(0, 20);
    let found = null;
    for (const f of files) {
      const mail = await simpleParser(await readFile(`.data/mail/${f}`));
      if (mail.headers.get('x-enquiry-reference') === lastReference) {
        found = mail;
        break;
      }
    }
    assert.ok(found, `no notification e-mail with reference ${lastReference}`);
    const to = (found.to?.value || []).map((v) => v.address.toLowerCase());
    for (const want of process.env.EXPECT_RECIPIENTS.split(',')) assert.ok(to.includes(want.trim().toLowerCase()), `${want} not in To: ${to.join(', ')}`);
    assert.equal(found.attachments.length, 1, 'photo attachment');
  });
}

await check('validation errors → 422 with field errors', async () => {
  const r = await post(form({ name: '', phone: 'abc', service: 'x', consent: '' }));
  assert.equal(r.status, 422);
  for (const f of ['name', 'phone', 'service', 'consent']) assert.ok(r.json.fieldErrors?.[f], f);
});

await check('fake image upload rejected → 422', async () => {
  const r = await post(form({}, { photo: { data: Buffer.from('<?php system($_GET[1]); ?>'.padEnd(64)), type: 'image/jpeg', name: 'x.jpg' } }));
  assert.equal(r.status, 422);
  assert.ok(r.json.fieldErrors?.photos);
});

await check('honeypot filled → fake 201, nothing stored', async () => {
  const r = await post(form({ company_website: 'https://spam.example' }));
  assert.equal(r.status, 201);
});

await check('submitted too fast → 400 spam_suspected', async () => {
  const r = await post(form({ startedAt: String(Date.now()) }));
  assert.equal(r.status, 400);
  assert.equal(r.json.error, 'spam_suspected');
});

await check('cross-origin post → 403', async () => {
  const r = await post(form(), { origin: 'https://evil.example' });
  assert.equal(r.status, 403);
});

await check('JSON body → 415', async () => {
  const r = await post(JSON.stringify({ a: 1 }), { 'content-type': 'application/json' });
  assert.equal(r.status, 415);
});

await check('rate limit → 429 after 5 requests from one IP', async () => {
  const ip = { 'x-forwarded-for': '192.0.2.77' };
  const statuses = [];
  for (let i = 0; i < 6; i++) {
    const res = await fetch(`${BASE}/api/leads`, { method: 'POST', body: form({ name: '' }), headers: ip });
    statuses.push(res.status);
    if (res.status === 429) assert.ok(res.headers.get('retry-after'));
  }
  assert.deepEqual(statuses, [422, 422, 422, 422, 422, 429]);
});

console.log(results.join('\n'));
if (results.some((r) => r.startsWith('❌'))) process.exit(1);
