'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics/client';
import type { EventParams } from '@/lib/analytics/events-core';

/** Fires a single service_view / location_view event when the page mounts. */
export function TrackView({ event, params }: { event: 'service_view' | 'location_view'; params: EventParams }) {
  const key = JSON.stringify(params);
  useEffect(() => {
    trackEvent(event, JSON.parse(key));
  }, [event, key]);
  return null;
}

export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event('nsfg:open-consent'))}>
      Cookie preferences
    </button>
  );
}
