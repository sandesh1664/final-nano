import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { BUSINESS } from '@/lib/site-config';
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';

const TITLE = 'Privacy Policy | Nano Shield Fabric Glow';
const DESCRIPTION = 'How Nano Shield Fabric Glow collects, uses and protects personal information submitted through this website, including quotation requests.';
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Privacy policy', path: '/privacy-policy' },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/privacy-policy', og: 'home' });

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: '/privacy-policy', name: TITLE, description: DESCRIPTION, hasBreadcrumb: true, dateModified: '2026-12-03' }), breadcrumbSchema(CRUMBS))} />
      <div className="container-page max-w-3xl py-14 sm:py-20">
        <Breadcrumbs items={CRUMBS} tone="dark" />
        <h1 className="mt-6 text-4xl sm:text-5xl">Privacy policy</h1>
        <p className="mt-3 text-sm text-ink/60">Last updated: <time dateTime="2026-12-03">3 December 2026</time></p>
        <div className="prose-nsfg mt-6">
          <p>
            This policy explains how {BUSINESS.name} (“Nano Shield”, “we”, “us”) handles personal information when you use this website or contact us. We aim to
            follow the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) and other applicable requirements.
          </p>
          <h2>Information we collect</h2>
          <ul>
            <li><strong>Quotation requests:</strong> your name, mobile number, optional email address, city, requested service, surface details, quantity or area, preferred date, message and any photos you choose to upload.</li>
            <li><strong>Direct contact:</strong> information you share when you WhatsApp, call or email us.</li>
            <li><strong>Analytics (only with your consent):</strong> anonymous usage information such as pages visited, collected through Google Analytics 4. We never send your name, phone number, email address or message content to analytics providers.</li>
          </ul>
          <h2>How we use your information</h2>
          <ul>
            <li>To respond to your enquiry, prepare a quotation and arrange your appointment.</li>
            <li>To send a confirmation of your enquiry when you provide an email address.</li>
            <li>To keep records of enquiries and services provided.</li>
            <li>To improve our website, using aggregated analytics where you have consented.</li>
          </ul>
          <p>We do not sell your personal information and we do not use your details for unrelated marketing without your permission.</p>
          <h2>Legal basis</h2>
          <p>We process enquiry information because you ask us to respond to your request and with your consent, which you give when you submit the form. Analytics cookies are used only if you accept them.</p>
          <h2>Sharing</h2>
          <p>
            Your information is shared only with service providers that help us operate — for example our email provider, website hosting and, where configured,
            our secure database provider — and only as needed to provide those services. We may disclose information where required by law.
          </p>
          <h2>Retention and security</h2>
          <p>
            We keep enquiry information only as long as necessary for the purposes above, or as required by law. Enquiry data is stored privately and is never
            published on this website. Form submissions are sent over encrypted HTTPS connections.
          </p>
          <h2>Your choices and rights</h2>
          <p>
            You may ask to access, correct or delete your personal information, or withdraw your consent, by emailing <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>. You can change your
            cookie choices at any time using the “Cookie preferences” link in the website footer (shown when analytics is enabled). See our{' '}
            <Link href="/cookie-policy">cookie policy</Link> for details.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about this policy? Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or call <a href={`tel:${BUSINESS.phoneE164}`}>{BUSINESS.phoneDisplay}</a>.
          </p>
        </div>
      </div>
    </>
  );
}
