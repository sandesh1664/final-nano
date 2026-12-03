'use client';

import Script from 'next/script';
import { useEffect, useId, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics/client';
import { whatsappUrl } from '@/lib/whatsapp';
import { BUSINESS, CONTACT_LINKS } from '@/lib/site-config';
import { CheckIcon, WhatsAppIcon } from '@/components/ui/Icons';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type FieldErrors = Partial<Record<string, string>>;

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const MAX_FILES = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

function uaeToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

/** Client-side checks mirror the server rules for fast feedback; the server re-validates everything. */
function clientValidate(form: HTMLFormElement): FieldErrors {
  const fd = new FormData(form);
  const errors: FieldErrors = {};
  const name = String(fd.get('name') || '').trim();
  const phone = String(fd.get('phone') || '').replace(/[\s\-().]/g, '');
  const email = String(fd.get('email') || '').trim();
  if (name.length < 2) errors.name = 'Please enter your name.';
  if (!/^\+?\d{8,15}$/.test(phone.replace(/^00/, '+'))) errors.phone = 'Please enter a valid mobile number, e.g. 05X XXX XXXX or +971 5X XXX XXXX.';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.';
  if (!fd.get('city')) errors.city = 'Please choose your city.';
  if (fd.get('city') === 'Other UAE' && String(fd.get('cityOther') || '').trim().length < 2) errors.cityOther = 'Please tell us which emirate or area.';
  if (!fd.get('service')) errors.service = 'Please choose the service you need.';
  const date = String(fd.get('preferredDate') || '');
  if (date && date < uaeToday()) errors.preferredDate = 'Please choose today or a future date.';
  const files = fd.getAll('photos').filter((f): f is File => typeof f !== 'string' && f.size > 0);
  if (files.length > MAX_FILES) errors.photos = `Please upload no more than ${MAX_FILES} photos.`;
  else if (files.some((f) => f.size > MAX_FILE_BYTES)) errors.photos = 'Each photo must be 5 MB or smaller.';
  if (!fd.get('consent')) errors.consent = 'Please confirm we may contact you about this enquiry.';
  return errors;
}

type Option = { value: string; label: string };

export function LeadForm({
  serviceOptions,
  cityOptions,
  defaultService = '',
  defaultCity = '',
  formLocation = 'contact_page',
}: {
  serviceOptions: Option[];
  cityOptions: readonly Option[];
  defaultService?: string;
  defaultCity?: string;
  formLocation?: string;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<{ reference: string; whatsappUrl: string; acknowledgementSent?: boolean } | null>(null);
  const [fallbackWa, setFallbackWa] = useState<string>(whatsappUrl());
  const [city, setCity] = useState(defaultCity);
  const [service, setService] = useState(defaultService);
  const [startedAt, setStartedAt] = useState('');
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;

  useEffect(() => setStartedAt(String(Date.now())), []);
  // Service / city CTAs elsewhere on the page (QuoteLink) preselect the matching fields.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; city?: string }>).detail || {};
      if (detail.service && (serviceOptions.some((o) => o.value === detail.service) || ['multiple', 'not-sure'].includes(detail.service))) setService(detail.service);
      if (detail.city && cityOptions.some((o) => o.value === detail.city)) setCity(detail.city);
    };
    window.addEventListener('nsfg:prefill', onPrefill);
    return () => window.removeEventListener('nsfg:prefill', onPrefill);
  }, [serviceOptions, cityOptions]);
  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
    if (status === 'error') summaryRef.current?.focus();
  }, [status]);

  const onFirstInteraction = () => {
    if (started.current) return;
    started.current = true;
    trackEvent('contact_form_start', { form_name: 'quotation', button_location: formLocation, lead_source: 'website_form' });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const service = String(fd.get('service') || '');
    const cityValue = String(fd.get('city') || '');
    trackEvent('contact_form_submit', { form_name: 'quotation', service_name: service, location: cityValue, button_location: formLocation, lead_source: 'website_form' });

    const clientErrors = clientValidate(form);
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors);
      setMessage('Please check the highlighted fields.');
      setStatus('error');
      trackEvent('contact_form_error', { form_name: 'quotation', error_type: 'client_validation', service_name: service, location: cityValue });
      return;
    }

    setStatus('submitting');
    setErrors({});
    setMessage('');
    try {
      const res = await fetch('/api/leads', { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setResult({ reference: data.reference, whatsappUrl: data.whatsappUrl, acknowledgementSent: data.acknowledgementSent });
        setStatus('success');
        const params = { form_name: 'quotation', service_name: service, location: cityValue, button_location: formLocation, lead_source: 'website_form' };
        trackEvent('contact_form_success', params);
        trackEvent('quote_request', params);
        form.reset();
        setService(defaultService);
        setCity(defaultCity);
        return;
      }
      setErrors(data.fieldErrors || {});
      setMessage(data.message || 'Something went wrong. Please try again or contact us on WhatsApp.');
      if (data.whatsappUrl) setFallbackWa(data.whatsappUrl);
      setStatus('error');
      trackEvent('contact_form_error', { form_name: 'quotation', error_type: String(data.error || res.status), service_name: service, location: cityValue });
    } catch {
      setMessage('We could not reach our server. Please check your connection, or contact us on WhatsApp.');
      setStatus('error');
      trackEvent('contact_form_error', { form_name: 'quotation', error_type: 'network', service_name: service, location: cityValue });
    }
  }

  if (status === 'success' && result) {
    return (
      <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" className="card self-start p-8 text-center outline-none sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-3xl">Thank you — your enquiry has been received</h3>
        <p className="mt-3 text-ink/80">
          Your enquiry reference is <strong className="font-mono text-navy-900">{result.reference}</strong>. Our team will review your request and contact you to
          confirm the details and your quotation.
          {result.acknowledgementSent ? ' A confirmation has been sent to your email address.' : ''}
        </p>
        <p className="mt-6 text-sm text-ink/70">Want to share photos or add more details? Continue the conversation on WhatsApp:</p>
        <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-3 min-h-12 px-6 text-sm" data-cta-location="form_success">
          <WhatsAppIcon /> Continue on WhatsApp
        </a>
        <button type="button" onClick={() => { setStatus('idle'); setResult(null); setStartedAt(String(Date.now())); }} className="mt-6 block w-full text-sm text-navy-700 underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (n: string) =>
    errors[n] ? (
      <p id={id(`${n}-error`)} className="field-error">
        {errors[n]}
      </p>
    ) : null;
  const aria = (n: string, hint?: boolean) => ({
    'aria-invalid': errors[n] ? (true as const) : undefined,
    'aria-describedby': [errors[n] ? id(`${n}-error`) : '', hint ? id(`${n}-hint`) : ''].filter(Boolean).join(' ') || undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={onFirstInteraction} noValidate className="card relative p-6 sm:p-8" aria-labelledby={id('title')} encType="multipart/form-data">
      <h3 id={id('title')} className="text-3xl">Request a free quotation</h3>
      <p className="mt-2 text-sm text-ink/70">No account needed. Fields marked * are required. We only use your details to respond to your enquiry.</p>

      {status === 'error' && message && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 outline-none">
          <p className="font-semibold">{message}</p>
          {!Object.keys(errors).length && (
            <p className="mt-2">
              <a href={fallbackWa} target="_blank" rel="noopener noreferrer" className="font-semibold underline" data-cta-location="form_error">
                Message us on WhatsApp
              </a>{' '}
              or call <a href={CONTACT_LINKS.tel} className="font-semibold underline" data-cta-location="form_error">{BUSINESS.phoneDisplay}</a>.
            </p>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id('name')} className="field-label">Full name *</label>
          <input id={id('name')} name="name" type="text" autoComplete="name" required maxLength={80} className="field-input" {...aria('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor={id('phone')} className="field-label">Mobile number *</label>
          <input id={id('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} placeholder="05X XXX XXXX" className="field-input" {...aria('phone')} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor={id('email')} className="field-label">Email <span className="font-normal text-ink/60">(optional)</span></label>
          <input id={id('email')} name="email" type="email" autoComplete="email" maxLength={254} className="field-input" {...aria('email')} />
          {err('email')}
        </div>
        <div>
          <label htmlFor={id('city')} className="field-label">City *</label>
          <select id={id('city')} name="city" required value={city} onChange={(e) => setCity(e.target.value)} className="field-input" {...aria('city')}>
            <option value="">Select your city</option>
            {cityOptions.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          {err('city')}
        </div>
        {city === 'Other UAE' && (
          <div className="sm:col-span-2">
            <label htmlFor={id('cityOther')} className="field-label">Which emirate or area? *</label>
            <input id={id('cityOther')} name="cityOther" type="text" maxLength={60} className="field-input" {...aria('cityOther')} />
            {err('cityOther')}
          </div>
        )}
        <div>
          <label htmlFor={id('service')} className="field-label">Service required *</label>
          <select id={id('service')} name="service" required value={service} onChange={(e) => setService(e.target.value)} className="field-input" {...aria('service')}>
            <option value="">Select a service</option>
            {serviceOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            <option value="multiple">Multiple services</option>
            <option value="not-sure">Not sure — I need advice</option>
          </select>
          {err('service')}
        </div>
        <div>
          <label htmlFor={id('surface')} className="field-label">Surface / material</label>
          <input id={id('surface')} name="surface" type="text" maxLength={120} placeholder="e.g. velvet sofa, wool rug, porcelain tiles" className="field-input" {...aria('surface')} />
          {err('surface')}
        </div>
        <div>
          <label htmlFor={id('quantity')} className="field-label">Quantity or approximate area</label>
          <input id={id('quantity')} name="quantity" type="text" maxLength={120} placeholder="e.g. 5-seater sofa, 2 king mattresses, 40 m²" className="field-input" {...aria('quantity')} />
          {err('quantity')}
        </div>
        <div>
          <label htmlFor={id('preferredDate')} className="field-label">Preferred date</label>
          <input id={id('preferredDate')} name="preferredDate" type="date" min={uaeToday()} className="field-input" {...aria('preferredDate')} />
          {err('preferredDate')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id('details')} className="field-label">Additional details</label>
          <textarea id={id('details')} name="details" rows={4} maxLength={2000} placeholder="Stains, fabric type, building access, anything else we should know" className="field-input" {...aria('details')} />
          {err('details')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id('photos')} className="field-label">Photos <span className="font-normal text-ink/60">(optional)</span></label>
          <input
            id={id('photos')}
            name="photos"
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            className="mt-1.5 block w-full text-sm text-ink/80 file:mr-4 file:min-h-11 file:rounded-full file:border-0 file:bg-navy-900 file:px-5 file:text-sm file:font-semibold file:text-ivory hover:file:bg-navy-700"
            {...aria('photos', true)}
          />
          <p id={id('photos-hint')} className="mt-1.5 text-xs text-ink/60">Up to 3 images (JPG, PNG, WEBP or HEIC), max 5 MB each.</p>
          {err('photos')}
        </div>
      </div>

      {/* Honeypot — hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('company_website')}>Company website</label>
        <input id={id('company_website')} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      {TURNSTILE_SITE_KEY && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile mt-5" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" />
        </>
      )}

      <div className="mt-6">
        <label className="flex items-start gap-3 text-sm text-ink/80">
          <input type="checkbox" name="consent" required className="h-6 w-6 shrink-0 accent-[#101b2b]" {...aria('consent')} />
          <span>
            I agree that Nano Shield may contact me by phone, WhatsApp or email about this enquiry, as described in the{' '}
            <a href="/privacy-policy" className="font-medium text-navy-700 underline underline-offset-2">privacy policy</a>. *
          </span>
        </label>
        {err('consent')}
      </div>

      <button type="submit" disabled={status === 'submitting'} className="btn-gold mt-6 min-h-13 w-full text-sm tracking-[0.12em] uppercase disabled:cursor-wait disabled:opacity-70">
        {status === 'submitting' ? 'Sending your enquiry…' : 'Request my free quote'}
      </button>
      <p className="mt-3 text-center text-xs text-ink/60" aria-live="polite">
        {status === 'submitting' ? 'Please wait while we send your enquiry.' : 'Prefer to chat? Use the WhatsApp button — we reply there too.'}
      </p>
    </form>
  );
}
