import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildWhatsAppMessage, whatsappUrl } from '../../lib/whatsapp.ts';
import { parseConsent, acceptAll, rejectOptional, createConsent, toGoogleConsent, CONSENT_VERSION } from '../../lib/analytics/consent-core.ts';
import { sanitizeEventParams, looksLikePii, resolveTrackingMode } from '../../lib/analytics/events-core.ts';
import { resolveSiteUrl, PRODUCTION_SITE_URL } from '../../lib/site-config.ts';
import { validateLead, normalizePhone, generateReference, sanitizeText, escapeHtml } from '../../lib/leads/validation.ts';

test('WhatsApp links are correctly encoded and contextual', () => {
  const url = whatsappUrl({ service: 'sofa cleaning', city: 'Abu Dhabi' });
  assert.ok(url.startsWith('https://wa.me/971525125623?text='));
  const text = decodeURIComponent(url.split('text=')[1]);
  assert.equal(text, 'Hello Nano Shield, I am interested in your sofa cleaning service in Abu Dhabi. I would like to request a quotation.');
  assert.ok(!url.includes(' '), 'no raw spaces');
  assert.match(buildWhatsAppMessage(), /services in the UAE/);
  assert.match(buildWhatsAppMessage({ city: 'Dubai' }), /professional cleaning and surface protection services in Dubai/);
  assert.match(buildWhatsAppMessage({ reference: 'NSF-261203-ABCDEF' }), /NSF-261203-ABCDEF/);
  assert.ok(whatsappUrl({ service: 'tile & grout' }).includes('%26'), '& must be encoded');
});

test('site URL never resolves to localhost or preview hosts', () => {
  assert.equal(resolveSiteUrl(undefined), PRODUCTION_SITE_URL);
  assert.equal(resolveSiteUrl('http://localhost:3000'), PRODUCTION_SITE_URL);
  assert.equal(resolveSiteUrl('https://my-branch.vercel.app'), PRODUCTION_SITE_URL);
  assert.equal(resolveSiteUrl('https://3000-abc.e2b.app'), PRODUCTION_SITE_URL);
  assert.equal(resolveSiteUrl('http://nanoshieldfabricglow.com'), PRODUCTION_SITE_URL, 'http rejected');
  assert.equal(resolveSiteUrl('https://www.nanoshieldfabricglow.com/'), 'https://www.nanoshieldfabricglow.com');
});

test('consent parsing, expiry and Google consent mapping', () => {
  const now = new Date('2026-12-03T10:00:00Z');
  assert.equal(parseConsent(null), null);
  assert.equal(parseConsent('garbage'), null);
  assert.equal(parseConsent(JSON.stringify({ v: 999, analytics: true, marketing: true, updatedAt: now.toISOString() }), now), null, 'old version re-asks');
  const a = acceptAll(now);
  assert.deepEqual(parseConsent(JSON.stringify(a), now), a);
  const expired = createConsent({ analytics: true, marketing: false }, new Date('2025-11-01T00:00:00Z'));
  assert.equal(parseConsent(JSON.stringify(expired), now), null, 'expires after 12 months');
  assert.deepEqual(toGoogleConsent(null), { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  assert.equal(toGoogleConsent(rejectOptional()).analytics_storage, 'denied');
  assert.equal(toGoogleConsent(createConsent({ analytics: true, marketing: false })).analytics_storage, 'granted');
  assert.equal(toGoogleConsent(createConsent({ analytics: true, marketing: false })).ad_storage, 'denied');
  assert.equal(a.v, CONSENT_VERSION);
});

test('analytics PII guard drops personal data and unknown keys', () => {
  const clean = sanitizeEventParams({
    service_name: 'sofa-cleaning',
    location: 'Dubai',
    button_location: 'hero',
    name: 'John Smith',
    phone: '+971501234567',
    email: 'a@b.com',
    message: 'hello',
    lead_source: 'call me on 050 123 4567',
    page_path: '/contact?email=a@b.com',
    error_type: 'john@example.com',
  });
  assert.deepEqual(clean, { page_path: '/contact', service_name: 'sofa-cleaning', location: 'Dubai', button_location: 'hero' });
  assert.ok(looksLikePii('+971 50 123 4567'));
  assert.ok(looksLikePii('me@example.ae'));
  assert.ok(!looksLikePii('sofa-cleaning'));
});

test('single tracking strategy: GTM wins over GA4, invalid IDs ignored', () => {
  assert.deepEqual(resolveTrackingMode('G-ABC1234', 'GTM-ABC123'), { mode: 'gtm', id: 'GTM-ABC123' });
  assert.deepEqual(resolveTrackingMode('G-ABC1234', ''), { mode: 'ga4', id: 'G-ABC1234' });
  assert.deepEqual(resolveTrackingMode('UA-1234-1', undefined), { mode: 'none', id: null });
  assert.deepEqual(resolveTrackingMode(undefined, undefined), { mode: 'none', id: null });
});

const now = new Date('2026-12-03T08:00:00Z');
const valid = { name: 'Aisha Khan', phone: '050 123 4567', email: 'AISHA@example.com', city: 'Dubai', cityOther: '', service: 'sofa-cleaning', surface: 'velvet', quantity: '5 seater', preferredDate: '2026-12-10', details: 'Coffee stain\non the arm', consent: 'on' };

test('lead validation accepts a valid enquiry and normalises data', () => {
  const r = validateLead(valid, now);
  assert.equal(r.ok, true);
  assert.equal(r.data.phone, '+971501234567');
  assert.equal(r.data.email, 'aisha@example.com');
  assert.equal(r.data.details, 'Coffee stain\non the arm');
});

test('lead validation rejects bad input with field errors', () => {
  const r = validateLead({ ...valid, name: '', phone: '123', email: 'nope', city: 'Paris', service: 'hacking', preferredDate: '2026-12-01', consent: '' }, now);
  assert.equal(r.ok, false);
  for (const f of ['name', 'phone', 'email', 'city', 'service', 'preferredDate', 'consent']) assert.ok(r.fieldErrors[f], `expected error for ${f}`);
  const other = validateLead({ ...valid, city: 'Other UAE', cityOther: '' }, now);
  assert.ok(other.fieldErrors.cityOther);
  const links = validateLead({ ...valid, details: 'http://a.com http://b.com http://c.com' }, now);
  assert.ok(links.fieldErrors.details);
  assert.equal(validateLead({ ...valid, email: '' }, now).ok, true, 'email optional');
});

test('sanitisation strips HTML and control characters', () => {
  assert.equal(sanitizeText('<script>alert(1)</script>Hi\u0000 there'), 'alert(1) Hi there');
  assert.equal(escapeHtml('<b>"x"&\'</b>'), '&lt;b&gt;&quot;x&quot;&amp;&#39;&lt;/b&gt;');
  const r = validateLead({ ...valid, name: '<img src=x onerror=alert(1)>' }, now);
  assert.equal(r.ok, false, 'name with markup leftovers rejected');
});

test('phone normalisation', () => {
  assert.equal(normalizePhone('0501234567'), '+971501234567');
  assert.equal(normalizePhone('+971 52 512 5623'), '+971525125623');
  assert.equal(normalizePhone('00971501234567'), '+971501234567');
  assert.equal(normalizePhone('+44 7700 900123'), '+447700900123');
  assert.equal(normalizePhone('12'), null);
  assert.equal(normalizePhone('+9711'), null);
});

test('enquiry references are unique and well-formed', () => {
  const refs = new Set(Array.from({ length: 2000 }, () => generateReference(now)));
  assert.ok(refs.size > 1990);
  for (const r of refs) assert.match(r, /^NSF-261203-[A-Z2-9]{6}$/);
});
