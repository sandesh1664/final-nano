import type { MetadataRoute } from 'next';
import { absoluteUrl, isIndexingAllowed } from '@/lib/site-config';

/**
 * robots.txt
 *  - Public pages, CSS, JS (/_next/) and images are crawlable.
 *  - Private API routes are disallowed.
 *  - Search and AI-assistant crawlers get the same public-content policy. Note:
 *    a named user-agent group REPLACES the "*" group for that bot, so each
 *    group repeats the disallow rules.
 *  - Preview/staging deployments (SITE_NOINDEX=true or VERCEL_ENV=preview) block everything.
 */
const PRIVATE_PATHS = ['/api/'];

const AI_AND_SEARCH_AGENTS = [
  'Googlebot',
  'Bingbot',
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Applebot-Extended',
  'DuckAssistBot',
];

export default function robots(): MetadataRoute.Robots {
  if (!isIndexingAllowed()) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE_PATHS },
      { userAgent: AI_AND_SEARCH_AGENTS, allow: '/', disallow: PRIVATE_PATHS },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
