import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';
/** Allow the site to be framed (only for preview environments). Never set in production. */
const allowFraming = process.env.ALLOW_FRAMING === 'true';
const turnstile = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

const GOOGLE = 'https://www.googletagmanager.com https://*.googletagmanager.com';
const GA_CONNECT = 'https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://*.google.com';
const CF = 'https://challenges.cloudflare.com';

const csp = [
  "default-src 'self'",
  // Next.js App Router emits inline bootstrap scripts; nonces would force every page to be dynamic.
  `script-src 'self' 'unsafe-inline' ${GOOGLE}${turnstile ? ` ${CF}` : ''}${isProd ? '' : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://*.g.doubleclick.net https://*.google.com https://*.google.ae`,
  "font-src 'self' data:",
  `connect-src 'self' ${GA_CONNECT}${turnstile ? ` ${CF}` : ''}`,
  `frame-src https://www.googletagmanager.com${turnstile ? ` ${CF}` : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me https://api.whatsapp.com",
  `frame-ancestors ${allowFraming ? '*' : "'self'"}`,
  ...(isProd && !allowFraming ? ['upgrade-insecure-requests'] : []),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(allowFraming ? [] : [{ key: 'X-Frame-Options', value: 'SAMEORIGIN' }]),
  ...(isProd ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : []),
];

const nextConfig: NextConfig = {
  // Allows isolated test builds (e.g. analytics consent tests) without touching the main .next output.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] },
      { source: '/og/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
      { source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
    ];
  },
  async redirects() {
    // Permanent (308) redirects for common legacy / mistyped URLs → canonical pages.
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/index.php', destination: '/', permanent: true },
      // One-page site: former About / Contact pages now live as homepage sections.
      { source: '/about', destination: '/#about', permanent: true },
      { source: '/about-us', destination: '/#about', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/contact-us', destination: '/#contact', permanent: true },
      { source: '/quote', destination: '/#quote', permanent: true },
      { source: '/get-a-quote', destination: '/#quote', permanent: true },
      { source: '/our-services', destination: '/services', permanent: true },
      { source: '/service', destination: '/services', permanent: true },
      { source: '/faqs', destination: '/faq', permanent: true },
      { source: '/blog', destination: '/guides', permanent: true },
      { source: '/blog/:slug', destination: '/guides/:slug', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/locations', destination: '/areas', permanent: true },
      { source: '/locations/:city', destination: '/areas/:city', permanent: true },
      { source: '/dubai', destination: '/areas/dubai', permanent: true },
      { source: '/abu-dhabi', destination: '/areas/abu-dhabi', permanent: true },
      { source: '/sharjah', destination: '/areas/sharjah', permanent: true },
      { source: '/areas/abudhabi', destination: '/areas/abu-dhabi', permanent: true },
      { source: '/services/sofa', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/services/upholstery-cleaning', destination: '/services/sofa-cleaning', permanent: true },
      { source: '/services/mattress', destination: '/services/mattress-cleaning', permanent: true },
      { source: '/services/carpet', destination: '/services/carpet-cleaning', permanent: true },
      { source: '/services/rug-cleaning', destination: '/services/carpet-cleaning', permanent: true },
      { source: '/services/tile-cleaning', destination: '/services/tile-grout-cleaning', permanent: true },
      { source: '/services/kitchen-floor-cleaning', destination: '/services/floor-cleaning', permanent: true },
      { source: '/services/nano-coating-dubai', destination: '/services/nano-coating', permanent: true },
    ];
  },
  async rewrites() {
    return [
      // Google Search Console HTML-file verification (token supplied via GOOGLE_SITE_VERIFICATION_FILE).
      { source: '/:file(google[0-9a-f]{6,32}\\.html)', destination: '/api/site-verification/:file' },
    ];
  },
};

export default nextConfig;
