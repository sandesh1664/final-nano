import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { BUSINESS, SITE_URL, isIndexingAllowed } from '@/lib/site-config';
import { graph, localBusinessSchema, organizationSchema, websiteSchema } from '@/lib/schema';
import { consentDefaultsScript } from '@/lib/analytics/consent-core';
import { TRACKING } from '@/lib/analytics/config';
import { JsonLd } from '@/components/seo/JsonLd';
import { Header } from '@/components/layout/Header';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider';

const inter = localFont({
  src: './fonts/inter-latin-wght.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});

const cormorant = localFont({
  src: './fonts/cormorant-latin-wght.woff2',
  variable: '--font-cormorant',
  display: 'swap',
  weight: '300 700',
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BUSINESS.name,
  title: { default: 'Nano Shield Fabric Glow | Premium Cleaning & Fabric Protection UAE', template: '%s' },
  description: BUSINESS.description,
  authors: [{ name: BUSINESS.name, url: SITE_URL }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  category: 'Cleaning services',
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: isIndexingAllowed(), follow: true },
  // Rendered only when the owner supplies a real token — never a placeholder.
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  other: { 'geo.region': 'AE', 'geo.placename': 'Dubai; Abu Dhabi; Sharjah' },
};

export const viewport: Viewport = {
  themeColor: '#101b2b',
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" dir="ltr" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        {TRACKING.mode !== 'none' && (
          // Consent Mode v2 defaults (all denied) — must run before any Google tag.
          <script id="consent-defaults" dangerouslySetInnerHTML={{ __html: consentDefaultsScript() }} />
        )}
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-[100] rounded-full bg-gold px-4 py-2 font-semibold text-navy-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to main content
        </a>
        <JsonLd data={graph(organizationSchema(), localBusinessSchema(), websiteSchema())} />
        <AnnouncementBar />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <AnalyticsProvider />
      </body>
    </html>
  );
}
