'use client';

import { CONSENT_STORAGE_KEY, parseConsent } from './consent-core';
import { isAnalyticsEvent, sanitizeEventParams, type AnalyticsEvent, type EventParams } from './events-core';
import { TRACKING } from './config';

export { TRACKING };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}


export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY))?.analytics === true;
  } catch {
    return false;
  }
}

/**
 * Sends an analytics event — only when tracking is configured AND the visitor
 * granted analytics consent. Parameters pass through the PII guard.
 */
export function trackEvent(name: AnalyticsEvent, params: EventParams = {}): void {
  if (typeof window === 'undefined' || TRACKING.mode === 'none') return;
  if (!isAnalyticsEvent(name) || !hasAnalyticsConsent()) return;

  const clean = sanitizeEventParams({ page_path: window.location.pathname, ...params });

  if (TRACKING.mode === 'gtm') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...clean });
  } else if (typeof window.gtag === 'function') {
    window.gtag('event', name, clean);
  }

  if (process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.debug('[analytics]', name, clean);
  }
}
