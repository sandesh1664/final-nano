'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import type { ConsentState } from '@/lib/analytics/consent-core';

type Props = {
  initial: ConsentState | null;
  showPreferences: boolean;
  onAcceptAll: () => void;
  onReject: () => void;
  onSave: (choice: { analytics: boolean; marketing: boolean }) => void;
  onClose?: () => void;
};

export function ConsentBanner({ initial, showPreferences, onAcceptAll, onReject, onSave, onClose }: Props) {
  const [managing, setManaging] = useState(showPreferences);
  const [analytics, setAnalytics] = useState(initial?.analytics ?? false);
  const [marketing, setMarketing] = useState(initial?.marketing ?? false);
  const titleId = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setManaging(showPreferences), [showPreferences]);
  useEffect(() => {
    if (managing) ref.current?.querySelector<HTMLElement>('input, button')?.focus();
  }, [managing]);
  useEffect(() => {
    if (!onClose) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-gold/30 bg-navy-950 p-5 text-ivory shadow-2xl sm:bottom-5 sm:p-6"
    >
      <h2 id={titleId} className="font-display text-xl text-gold-light">
        {managing ? 'Cookie preferences' : 'Your privacy choices'}
      </h2>
      {!managing ? (
        <p className="mt-2 text-sm leading-relaxed text-ivory/80">
          We use essential storage to run this website. With your permission, we would also like to use analytics
          cookies to understand how visitors use the site so we can improve it. We never send your name, phone number,
          email or message to analytics providers. Read our{' '}
          <Link href="/cookie-policy" className="underline decoration-gold/60 underline-offset-2 hover:text-gold-light">
            cookie policy
          </Link>
          .
        </p>
      ) : (
        <fieldset className="mt-3 space-y-3">
          <legend className="sr-only">Choose which optional cookies to allow</legend>
          <div className="flex items-start justify-between gap-4 rounded-xl bg-white/5 p-3">
            <div>
              <p className="text-sm font-semibold">Strictly necessary</p>
              <p className="text-xs text-ivory/70">Remembers your cookie choice and keeps the site secure. Always on.</p>
            </div>
            <span className="shrink-0 rounded-full bg-gold/15 px-2 py-1 text-xs text-gold-light">Always on</span>
          </div>
          <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl bg-white/5 p-3">
            <span>
              <span className="block text-sm font-semibold">Analytics</span>
              <span className="block text-xs text-ivory/70">Google Analytics 4 — anonymous usage statistics such as pages visited.</span>
            </span>
            <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#c6a66b]" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
          </label>
          <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl bg-white/5 p-3">
            <span>
              <span className="block text-sm font-semibold">Marketing</span>
              <span className="block text-xs text-ivory/70">Allows advertising measurement signals if we run Google Ads campaigns in future.</span>
            </span>
            <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#c6a66b]" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
          </label>
        </fieldset>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={onAcceptAll} className="btn-gold min-h-11 px-4 text-sm">
          Accept all
        </button>
        <button type="button" onClick={onReject} className="btn-outline-light min-h-11 px-4 text-sm">
          Reject optional cookies
        </button>
        {managing ? (
          <button type="button" onClick={() => onSave({ analytics, marketing })} className="btn-outline-light min-h-11 px-4 text-sm">
            Save preferences
          </button>
        ) : (
          <button type="button" onClick={() => setManaging(true)} className="min-h-11 px-3 text-sm text-gold-light underline underline-offset-4">
            Manage preferences
          </button>
        )}
        {onClose && (
          <button type="button" onClick={onClose} className="ml-auto min-h-11 px-3 text-sm text-ivory/70 hover:text-ivory">
            Close
          </button>
        )}
      </div>
    </div>
  );
}
