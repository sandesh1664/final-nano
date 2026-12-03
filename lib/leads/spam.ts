import { createHash } from 'node:crypto';

/**
 * Layered spam protection:
 *  1. Honeypot field (hidden from humans).
 *  2. Minimum fill time (bots submit instantly).
 *  3. Per-IP rate limiting.
 *  4. Optional Cloudflare Turnstile verification when keys are configured.
 */

export const HONEYPOT_FIELD = 'company_website';
export const MIN_FILL_MS = 3000;
export const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

export function checkHoneypot(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

export function checkFillTime(startedAt: unknown, now = Date.now()): 'ok' | 'too_fast' | 'invalid' {
  const t = Number(startedAt);
  if (!Number.isFinite(t) || t <= 0) return 'invalid';
  const elapsed = now - t;
  if (elapsed < MIN_FILL_MS) return 'too_fast';
  if (elapsed > MAX_FORM_AGE_MS) return 'invalid';
  return 'ok';
}

/* ---------------- Rate limiting (in-memory, per server instance) ---------------- */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

export function clientKey(headers: Headers): string {
  const ip = headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip') || 'unknown';
  // Hash so raw IP addresses are never kept in memory or logs.
  return createHash('sha256').update(`nsfg:${ip}`).digest('hex').slice(0, 32);
}

export function rateLimit(key: string, now = Date.now(), max = MAX_REQUESTS, windowMs = WINDOW_MS): { allowed: boolean; retryAfter: number } {
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return { allowed: false, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return { allowed: true, retryAfter: 0 };
}

export function resetRateLimits() {
  hits.clear();
}

/* ---------------- Optional Cloudflare Turnstile ---------------- */

export function turnstileEnabled(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
}

export async function verifyTurnstile(token: unknown, ip?: string | null): Promise<boolean> {
  if (!turnstileEnabled()) return true;
  if (typeof token !== 'string' || !token) return false;
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: token });
    if (ip) body.set('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(8000) });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
