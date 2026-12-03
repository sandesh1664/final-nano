import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { BUSINESS } from '@/lib/site-config';
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { CookiePreferencesButton } from '@/components/analytics/TrackView';
import { TRACKING } from '@/lib/analytics/config';

const TITLE = 'Cookie Policy | Nano Shield Fabric Glow';
const DESCRIPTION = 'Which cookies and similar technologies the Nano Shield website uses, why, and how to accept, reject or change optional analytics cookies.';
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Cookie policy', path: '/cookie-policy' },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/cookie-policy', og: 'home' });

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: '/cookie-policy', name: TITLE, description: DESCRIPTION, hasBreadcrumb: true, dateModified: '2026-12-03' }), breadcrumbSchema(CRUMBS))} />
      <div className="container-page max-w-3xl py-14 sm:py-20">
        <Breadcrumbs items={CRUMBS} tone="dark" />
        <h1 className="mt-6 text-4xl sm:text-5xl">Cookie policy</h1>
        <p className="mt-3 text-sm text-ink/60">Last updated: <time dateTime="2026-12-03">3 December 2026</time></p>
        <div className="prose-nsfg mt-6">
          <p>Cookies are small files stored by your browser. Similar technologies, such as local storage, work in the same way. This page explains what we use and why.</p>
          <h2>Strictly necessary</h2>
          <p>
            We store your cookie choice (<code>nsfg_consent</code>, in local storage) so we do not ask you on every page. This is required for the website to respect
            your preferences and cannot be switched off.
          </p>
          <h2>Analytics (optional)</h2>
          <p>
            If you accept analytics cookies, we use Google Analytics 4 to understand which pages are useful and how visitors find us. Cookies such as <code>_ga</code>{' '}
            and <code>_ga_*</code> may be set. Analytics scripts are <strong>not loaded at all</strong> until you give consent, and we never send your name, phone
            number, email address or message to Google.
          </p>
          <h2>Marketing (optional)</h2>
          <p>We do not currently run advertising campaigns. If we do in future, advertising measurement will only be enabled if you allow marketing cookies.</p>
          <h2>Third-party links</h2>
          <p>WhatsApp links open WhatsApp, which is operated by Meta and governed by its own privacy policy.</p>
          <h2>Changing your choice</h2>
          <p>
            {TRACKING.mode !== 'none' ? (
              <>
                You can change your choice at any time: <CookiePreferencesButton className="font-medium text-navy-700 underline decoration-gold underline-offset-4" />. If you withdraw consent, analytics cookies are deleted and analytics stops.
              </>
            ) : (
              <>Analytics is currently not enabled on this website, so no optional cookies are set.</>
            )}{' '}
            Your choice is remembered for 12 months, after which we will ask again.
          </p>
          <p>
            For more about how we handle personal data, see our <Link href="/privacy-policy">privacy policy</Link> or email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
          </p>
        </div>
      </div>
    </>
  );
}
