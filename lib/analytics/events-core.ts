/**
 * Analytics event definitions and PII guard (framework-free, unit-tested).
 *
 * Rule: never send names, phone numbers, email addresses, message content or
 * any other personally identifiable information to Google Analytics / GTM.
 * Only whitelisted parameter keys are forwarded, and any value that looks like
 * an email address or phone number is dropped.
 */

export const ANALYTICS_EVENTS = [
  'page_view',
  'whatsapp_click',
  'phone_click',
  'email_click',
  'contact_form_start',
  'contact_form_submit',
  'contact_form_success',
  'contact_form_error',
  'quote_request',
  'service_view',
  'location_view',
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

export const ALLOWED_PARAMS = [
  'page_path',
  'page_title',
  'page_location',
  'service_name',
  'location',
  'button_location',
  'lead_source',
  'form_name',
  'error_type',
  'link_type',
] as const;

export type AllowedParam = (typeof ALLOWED_PARAMS)[number];
export type EventParams = Partial<Record<AllowedParam, string>>;

const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/;
// 7+ digits, optionally with spaces, dashes, dots, brackets or a leading "+"
const PHONE_RE = /(?:\+?\d[\s\-().]*){7,}/;

export function looksLikePii(value: string): boolean {
  return EMAIL_RE.test(value) || PHONE_RE.test(value);
}

/** Removes the query string and hash so URL parameters can never leak data. */
export function stripUrl(value: string): string {
  return value.split(/[?#]/)[0];
}

export function sanitizeEventParams(params: Record<string, unknown> = {}): EventParams {
  const out: EventParams = {};
  for (const key of ALLOWED_PARAMS) {
    const raw = params[key];
    if (raw === undefined || raw === null) continue;
    let value = String(raw).trim().slice(0, 100);
    if (key === 'page_path' || key === 'page_location') value = stripUrl(value);
    if (!value || looksLikePii(value)) continue;
    out[key] = value;
  }
  return out;
}

export function isAnalyticsEvent(name: string): name is AnalyticsEvent {
  return (ANALYTICS_EVENTS as readonly string[]).includes(name);
}

export const GA_ID_RE = /^G-[A-Z0-9]{4,16}$/;
export const GTM_ID_RE = /^GTM-[A-Z0-9]{4,12}$/;

export type TrackingMode = 'gtm' | 'ga4' | 'none';

/**
 * Single tracking strategy: if a GTM container is configured, GA4 must be
 * configured INSIDE GTM and the direct gtag.js integration is not loaded —
 * this prevents duplicate events.
 */
export function resolveTrackingMode(gaId?: string, gtmId?: string): { mode: TrackingMode; id: string | null } {
  const gtm = gtmId?.trim();
  const ga = gaId?.trim();
  if (gtm && GTM_ID_RE.test(gtm)) return { mode: 'gtm', id: gtm };
  if (ga && GA_ID_RE.test(ga)) return { mode: 'ga4', id: ga };
  return { mode: 'none', id: null };
}
