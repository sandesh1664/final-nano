/**
 * Cookie-consent state handling (framework-free, unit-tested).
 *
 * Categories:
 *  - necessary  — always on; stores this consent choice only.
 *  - analytics  — Google Analytics 4 measurement (analytics_storage).
 *  - marketing  — advertising signals (ad_storage, ad_user_data, ad_personalization).
 *
 * Nothing optional is loaded until the visitor opts in. Choices expire after
 * CONSENT_MAX_AGE_DAYS and the visitor is asked again.
 */

export const CONSENT_STORAGE_KEY = 'nsfg_consent';
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_DAYS = 365;

export type ConsentState = {
  v: number;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

export type GoogleConsent = {
  analytics_storage: 'granted' | 'denied';
  ad_storage: 'granted' | 'denied';
  ad_user_data: 'granted' | 'denied';
  ad_personalization: 'granted' | 'denied';
};

export function createConsent(choice: { analytics: boolean; marketing: boolean }, now: Date = new Date()): ConsentState {
  return { v: CONSENT_VERSION, necessary: true, analytics: !!choice.analytics, marketing: !!choice.marketing, updatedAt: now.toISOString() };
}

export const acceptAll = (now?: Date) => createConsent({ analytics: true, marketing: true }, now);
export const rejectOptional = (now?: Date) => createConsent({ analytics: false, marketing: false }, now);

/** Parses stored consent; returns null when missing, malformed, outdated or expired. */
export function parseConsent(raw: string | null | undefined, now: Date = new Date()): ConsentState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<ConsentState>;
    if (!data || data.v !== CONSENT_VERSION) return null;
    if (typeof data.analytics !== 'boolean' || typeof data.marketing !== 'boolean') return null;
    const ts = Date.parse(String(data.updatedAt));
    if (Number.isNaN(ts)) return null;
    if (now.getTime() - ts > CONSENT_MAX_AGE_DAYS * 86_400_000) return null;
    return { v: CONSENT_VERSION, necessary: true, analytics: data.analytics, marketing: data.marketing, updatedAt: new Date(ts).toISOString() };
  } catch {
    return null;
  }
}

/** Maps a consent state to Google Consent Mode v2 signals. Missing consent = everything denied. */
export function toGoogleConsent(state: ConsentState | null): GoogleConsent {
  const a = state?.analytics ? 'granted' : 'denied';
  const m = state?.marketing ? 'granted' : 'denied';
  return { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m };
}

/**
 * Inline <head> script: defines the dataLayer/gtag stub and sets Consent Mode
 * defaults to "denied" BEFORE any Google tag can load, then re-applies a
 * previously stored choice.
 */
export function consentDefaultsScript(): string {
  return [
    'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;',
    "gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});",
    "gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',false);",
    `try{var c=JSON.parse(localStorage.getItem('${CONSENT_STORAGE_KEY}')||'null');`,
    `if(c&&c.v===${CONSENT_VERSION}&&(Date.now()-Date.parse(c.updatedAt))<${CONSENT_MAX_AGE_DAYS * 86_400_000}){`,
    "var a=c.analytics?'granted':'denied',m=c.marketing?'granted':'denied';",
    "gtag('consent','update',{analytics_storage:a,ad_storage:m,ad_user_data:m,ad_personalization:m});}}catch(e){}",
  ].join('');
}
