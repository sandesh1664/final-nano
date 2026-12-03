import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkHoneypot, checkFillTime, rateLimit, resetRateLimits, clientKey } from '../../lib/leads/spam.ts';
import { validateUploads } from '../../lib/leads/uploads.ts';

test('honeypot and fill-time checks', () => {
  assert.equal(checkHoneypot(''), false);
  assert.equal(checkHoneypot('http://spam'), true);
  const now = Date.now();
  assert.equal(checkFillTime(now - 500, now), 'too_fast');
  assert.equal(checkFillTime(now - 10_000, now), 'ok');
  assert.equal(checkFillTime('', now), 'invalid');
  assert.equal(checkFillTime(now - 2 * 86_400_000, now), 'invalid');
});

test('rate limiter blocks after 5 requests per window', () => {
  resetRateLimits();
  const key = clientKey(new Headers({ 'x-forwarded-for': '203.0.113.9' }));
  assert.equal(key.length, 32);
  assert.ok(!key.includes('203'), 'IP is hashed');
  for (let i = 0; i < 5; i++) assert.equal(rateLimit(key, 1000 + i).allowed, true);
  const blocked = rateLimit(key, 2000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfter > 0);
  assert.equal(rateLimit(key, 1000 + 11 * 60_000).allowed, true, 'window resets');
});

const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(100)]);
const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(100)]);

test('uploads validated by magic bytes, renamed and size-limited', async () => {
  const ok = await validateUploads([new File([jpeg], '../../etc/passwd.jpg'), new File([png], 'x.png')], 'NSF-1');
  assert.equal(ok.ok, true);
  assert.deepEqual(ok.files.map((f) => f.filename), ['NSF-1-photo-1.jpg', 'NSF-1-photo-2.png']);
  const fake = await validateUploads([new File([Buffer.from('<?php echo 1; ?>'.padEnd(40))], 'shell.jpg', { type: 'image/jpeg' })], 'NSF-1');
  assert.equal(fake.ok, false);
  const many = await validateUploads([1, 2, 3, 4].map(() => new File([jpeg], 'a.jpg')), 'NSF-1');
  assert.equal(many.ok, false);
  const big = await validateUploads([new File([Buffer.concat([jpeg, Buffer.alloc(5 * 1024 * 1024)])], 'big.jpg')], 'NSF-1');
  assert.equal(big.ok, false);
});
