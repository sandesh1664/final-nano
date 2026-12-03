import { z } from 'zod';
import { SERVICES } from '../content/services.ts';

/**
 * Server-side validation and sanitisation for quotation requests.
 * Framework-free so it can be unit-tested with plain Node.
 */

export const LEAD_STATUSES = ['new', 'contacted', 'quotation_sent', 'follow_up', 'converted', 'closed'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const CITY_VALUES = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Other UAE'] as const;
export const SERVICE_VALUES: [string, ...string[]] = ['multiple', 'not-sure', ...SERVICES.map((s) => s.slug)];

export const SERVICE_LABELS: Record<string, string> = {
  ...Object.fromEntries(SERVICES.map((s) => [s.slug, s.name])),
  multiple: 'Multiple services',
  'not-sure': 'Not sure — need advice',
};

/** Remove HTML tags, control characters and excess whitespace. */
export function sanitizeText(value: unknown, { multiline = false, max = 500 } = {}): string {
  if (typeof value !== 'string') return '';
  let v = value.normalize('NFKC');
  v = v.replace(/<[^>]*>/g, ' ');
  v = multiline ? v.replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202E]/g, '') : v.replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202E]/g, ' ');
  v = multiline ? v.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n') : v.replace(/\s+/g, ' ');
  return v.trim().slice(0, max);
}

/** Normalise a phone number to "+<digits>"; returns null if implausible. UAE local formats are converted to +971. */
export function normalizePhone(raw: string): string | null {
  let v = raw.replace(/[\s\-().]/g, '');
  if (v.startsWith('00')) v = `+${v.slice(2)}`;
  if (/^05\d{8}$/.test(v)) v = `+971${v.slice(1)}`;
  else if (/^5\d{8}$/.test(v)) v = `+971${v}`;
  if (!/^\+?\d{8,15}$/.test(v)) return null;
  if (!v.startsWith('+')) v = `+${v}`;
  if (v.startsWith('+971') && !/^\+971\d{8,9}$/.test(v)) return null;
  return v;
}

/** Today's date in the UAE (Asia/Dubai) as YYYY-MM-DD. */
export function uaeToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

const optionalText = (max: number, multiline = false) =>
  z.preprocess((v) => sanitizeText(v, { multiline, max: max + 1 }), z.string().max(max, `Please keep this under ${max} characters.`));

export function leadSchema(now: Date = new Date()) {
  const today = uaeToday(now);
  const maxDate = uaeToday(new Date(now.getTime() + 365 * 86_400_000));
  return z
    .object({
      name: z.preprocess(
        (v) => sanitizeText(v, { max: 81 }),
        z.string().min(2, 'Please enter your name.').max(80, 'Please keep your name under 80 characters.').regex(/^[\p{L}\p{M}' .\-]+$/u, 'Please use letters only in your name.'),
      ),
      phone: z.preprocess(
        (v) => sanitizeText(v, { max: 30 }),
        z.string().min(1, 'Please enter your mobile number.').transform((v, ctx) => {
          const n = normalizePhone(v);
          if (!n) {
            ctx.addIssue({ code: 'custom', message: 'Please enter a valid mobile number, e.g. 05X XXX XXXX or +971 5X XXX XXXX.' });
            return z.NEVER;
          }
          return n;
        }),
      ),
      email: z.preprocess(
        (v) => sanitizeText(v, { max: 255 }).toLowerCase(),
        z.union([z.literal(''), z.email('Please enter a valid email address.').max(254)]),
      ),
      city: z.enum(CITY_VALUES, { message: 'Please choose your city.' }),
      cityOther: optionalText(60),
      service: z.enum(SERVICE_VALUES, { message: 'Please choose the service you need.' }),
      surface: optionalText(120),
      quantity: optionalText(120),
      preferredDate: z.preprocess(
        (v) => sanitizeText(v, { max: 10 }),
        z.union([
          z.literal(''),
          z
            .string()
            .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please choose a valid date.')
            .refine((d) => !Number.isNaN(Date.parse(d)), 'Please choose a valid date.')
            .refine((d) => d >= today, 'Please choose today or a future date.')
            .refine((d) => d <= maxDate, 'Please choose a date within the next 12 months.'),
        ]),
      ),
      details: optionalText(2000, true),
      consent: z.preprocess((v) => v === 'on' || v === 'true' || v === true, z.literal(true, { message: 'Please confirm we may contact you about this enquiry.' })),
    })
    .superRefine((data, ctx) => {
      if (data.city === 'Other UAE' && data.cityOther.length < 2) {
        ctx.addIssue({ code: 'custom', path: ['cityOther'], message: 'Please tell us which emirate or area.' });
      }
      const links = (data.details.match(/https?:\/\/|www\./gi) || []).length;
      if (links > 2) ctx.addIssue({ code: 'custom', path: ['details'], message: 'Please remove links from your message.' });
    });
}

export type LeadInput = z.infer<ReturnType<typeof leadSchema>>;

export function validateLead(input: Record<string, unknown>, now?: Date) {
  const result = leadSchema(now).safeParse(input);
  if (result.success) return { ok: true as const, data: result.data };
  const fieldErrors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { ok: false as const, fieldErrors };
}

const REF_ALPHABET = 'ABCDEFGHJKMNPQRSTVWXYZ23456789';

/** Unique, human-friendly enquiry reference, e.g. NSF-261203-K7M2QX. */
export function generateReference(now: Date = new Date(), randomBytes?: Uint8Array): string {
  const date = uaeToday(now).replace(/-/g, '').slice(2);
  const bytes = randomBytes ?? crypto.getRandomValues(new Uint8Array(6));
  const suffix = Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join('');
  return `NSF-${date}-${suffix}`;
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
