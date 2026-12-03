'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CONSENT_STORAGE_KEY,
  acceptAll,
  createConsent,
  parseConsent,
  rejectOptional,
  toGoogleConsent,
  type ConsentState,
} from '@/lib/analytics/consent-core';
import { TRACKING, trackEvent } from '@/lib/analytics/client';
import { ConsentBanner } from './ConsentBanner';

export const OPEN_CONSENT_EVENT = 'nsfg:open-consent';

function readConsent(): ConsentState | null {
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

function deleteGoogleCookies() {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (/^(_ga|_gid|_gat|_gcl)/.test(name)) {
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
      });
    }
  });
}

/**
 * Loads GA4 *or* GTM (never both) only after analytics consent, sends one
 * page_view per route change, and tracks WhatsApp / phone / email clicks via
 * a single delegated listener (no per-link client JS needed).
 */
export function AnalyticsProvider() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const [ready, setReady] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const initialised = useRef(false);
  const lastPath = useRef<string | null>(null);

  const enabled = TRACKING.mode !== 'none';
  const analyticsGranted = enabled && consent?.analytics === true;

  // Load stored choice after hydration.
  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
    const open = () => setPrefsOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  // Initialise the chosen tag (runs before the page_view effect below).
  useEffect(() => {
    if (!analyticsGranted || initialised.current) return;
    initialised.current = true;
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) window.gtag = function gtag() { window.dataLayer!.push(arguments); };
    if (TRACKING.mode === 'ga4') {
      window.gtag('js', new Date());
      window.gtag('config', TRACKING.id, {
        send_page_view: false, // page_view is sent manually once per route → no duplicates
        allow_google_signals: consent?.marketing === true,
        allow_ad_personalization_signals: consent?.marketing === true,
      });
    } else if (TRACKING.mode === 'gtm') {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    }
  }, [analyticsGranted, consent?.marketing]);

  // One page_view per distinct path.
  useEffect(() => {
    if (!analyticsGranted || lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackEvent('page_view', {
      page_path: pathname,
      page_title: document.title,
      page_location: `${window.location.origin}${pathname}`,
    });
  }, [analyticsGranted, pathname]);

  // Delegated click tracking for contact links.
  useEffect(() => {
    if (!analyticsGranted) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const params = {
        button_location: link.dataset.ctaLocation || 'unspecified',
        service_name: link.dataset.service,
        location: link.dataset.location,
        lead_source: 'website',
      };
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent('whatsapp_click', { ...params, link_type: 'whatsapp' });
      else if (href.startsWith('tel:')) trackEvent('phone_click', { ...params, link_type: 'phone' });
      else if (href.startsWith('mailto:')) trackEvent('email_click', { ...params, link_type: 'email' });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [analyticsGranted]);

  const save = useCallback(
    (next: ConsentState) => {
      const revoked = consent?.analytics === true && !next.analytics;
      try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable — choice applies to this page view only */
      }
      window.gtag?.('consent', 'update', toGoogleConsent(next));
      setConsent(next);
      setPrefsOpen(false);
      if (revoked) {
        // Remove analytics cookies and reload so no Google script stays active.
        deleteGoogleCookies();
        window.location.reload();
      }
    },
    [consent],
  );

  if (!enabled || !ready) return null;

  return (
    <>
      {analyticsGranted && TRACKING.mode === 'ga4' && (
        <Script id="ga4-loader" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${TRACKING.id}`} />
      )}
      {analyticsGranted && TRACKING.mode === 'gtm' && (
        <Script id="gtm-loader" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${TRACKING.id}`} />
      )}
      {(consent === null || prefsOpen) && (
        <ConsentBanner
          initial={consent}
          showPreferences={prefsOpen}
          onAcceptAll={() => save(acceptAll())}
          onReject={() => save(rejectOptional())}
          onSave={(choice) => save(createConsent(choice))}
          onClose={consent ? () => setPrefsOpen(false) : undefined}
        />
      )}
    </>
  );
}
