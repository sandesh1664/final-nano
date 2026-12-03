import { NextResponse, type NextRequest } from 'next/server';
import { validateLead, generateReference, SERVICE_LABELS } from '@/lib/leads/validation';
import { validateUploads, UPLOAD_LIMITS } from '@/lib/leads/uploads';
import { HONEYPOT_FIELD, checkFillTime, checkHoneypot, clientKey, rateLimit, verifyTurnstile } from '@/lib/leads/spam';
import { storeLead, storageConfigured } from '@/lib/leads/storage';
import { emailConfigured, sendAcknowledgement, sendNotification } from '@/lib/leads/email';
import { whatsappUrl } from '@/lib/whatsapp';
import type { LeadRecord } from '@/lib/leads/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = UPLOAD_LIMITS.maxTotalBytes + 512 * 1024;
const NO_STORE = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };

function json(body: Record<string, unknown>, status: number, extra: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { ...NO_STORE, ...extra } });
}

/** Reject cross-site form posts (basic CSRF protection for a public, cookie-less endpoint). */
function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Logs operational problems WITHOUT any customer personal data. */
function logIssue(reference: string, detail: Record<string, unknown>) {
  console.error(`[leads] ${reference}`, JSON.stringify(detail));
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ ok: false, error: 'forbidden' }, 403);

  const length = Number(req.headers.get('content-length') || 0);
  if (length > MAX_BODY_BYTES) return json({ ok: false, error: 'payload_too_large', message: 'Your photos are too large. Please upload smaller images.' }, 413);

  const type = req.headers.get('content-type') || '';
  if (!type.startsWith('multipart/form-data') && !type.startsWith('application/x-www-form-urlencoded')) {
    return json({ ok: false, error: 'unsupported_media_type' }, 415);
  }

  const limit = rateLimit(clientKey(req.headers));
  if (!limit.allowed) {
    return json({ ok: false, error: 'rate_limited', message: 'Too many enquiries were sent from your connection. Please try again later or contact us on WhatsApp.' }, 429, { 'Retry-After': String(limit.retryAfter) });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ ok: false, error: 'bad_request', message: 'We could not read your form. Please try again.' }, 400);
  }

  // Spam checks
  if (checkHoneypot(form.get(HONEYPOT_FIELD))) {
    // Pretend success so automated bots get no signal; nothing is stored or sent.
    return json({ ok: true, reference: generateReference() }, 201);
  }
  const timing = checkFillTime(form.get('startedAt'));
  if (timing !== 'ok') {
    return json({ ok: false, error: 'spam_suspected', message: 'Your submission could not be verified. Please reload the page and try again.' }, 400);
  }
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
  if (!(await verifyTurnstile(form.get('cf-turnstile-response'), ip))) {
    return json({ ok: false, error: 'captcha_failed', message: 'Please complete the security check and try again.' }, 400);
  }

  // Validation + sanitisation
  const raw: Record<string, unknown> = {};
  for (const key of ['name', 'phone', 'email', 'city', 'cityOther', 'service', 'surface', 'quantity', 'preferredDate', 'details', 'consent']) {
    const v = form.get(key);
    raw[key] = typeof v === 'string' ? v : '';
  }
  const result = validateLead(raw);
  if (!result.ok) {
    return json({ ok: false, error: 'validation_failed', message: 'Please check the highlighted fields.', fieldErrors: result.fieldErrors }, 422);
  }
  const data = result.data;

  const reference = generateReference();
  const uploads = await validateUploads(form.getAll('photos').filter((f): f is File => typeof f !== 'string'), reference);
  if (!uploads.ok) {
    return json({ ok: false, error: 'validation_failed', message: uploads.error, fieldErrors: { photos: uploads.error } }, 422);
  }

  const city = data.city === 'Other UAE' ? `Other UAE — ${data.cityOther}` : data.city;
  const lead: LeadRecord = {
    reference,
    status: 'new',
    createdAt: new Date().toISOString(),
    name: data.name,
    phone: data.phone,
    email: data.email || null,
    city,
    service: data.service,
    serviceLabel: SERVICE_LABELS[data.service] ?? data.service,
    surface: data.surface || null,
    quantity: data.quantity || null,
    preferredDate: data.preferredDate || null,
    details: data.details || null,
    attachments: uploads.files.map(({ filename, contentType, size }) => ({ filename, contentType, size })),
    source: 'website',
  };

  const followUp = whatsappUrl({ service: lead.serviceLabel.toLowerCase(), city: data.city === 'Other UAE' ? undefined : data.city, reference });
  const storage = storageConfigured();

  if (!storage.postgres && !storage.file && !emailConfigured()) {
    logIssue(reference, { error: 'no_delivery_channel_configured' });
    return json(
      {
        ok: false,
        error: 'not_configured',
        message: 'Our online form is temporarily unavailable, so your enquiry was not sent. Please contact us on WhatsApp or by phone instead.',
        whatsappUrl: whatsappUrl({ service: lead.serviceLabel.toLowerCase(), city: data.city === 'Other UAE' ? undefined : data.city }),
      },
      503,
    );
  }

  const [stored, notified] = await Promise.all([storeLead(lead), sendNotification(lead, uploads.files)]);
  const delivered = stored.some((r) => r.ok) || notified.ok;

  const failures = [...stored, notified].filter((r) => r.configured && !r.ok).map((r) => ({ channel: r.channel, error: r.error }));
  if (failures.length) logIssue(reference, { failures });

  if (!delivered) {
    return json(
      {
        ok: false,
        error: 'delivery_failed',
        message: 'Sorry — we could not send your enquiry right now. Please contact us on WhatsApp or by phone so we can help.',
        whatsappUrl: whatsappUrl({ service: lead.serviceLabel.toLowerCase(), city: data.city === 'Other UAE' ? undefined : data.city }),
      },
      503,
    );
  }

  const ack = await sendAcknowledgement(lead);
  if (ack.configured && !ack.ok) logIssue(reference, { failures: [{ channel: ack.channel, error: ack.error }] });

  return json({ ok: true, reference, whatsappUrl: followUp, acknowledgementSent: ack.ok }, 201);
}
