# Nano Shield Fabric Glow — Website

Marketing and lead-generation website for **Nano Shield Fabric Glow**: sofa, mattress, carpet, tile and floor cleaning plus fabric and surface protection in Dubai, Abu Dhabi and Sharjah.

Production domain: **https://nanoshieldfabricglow.com**

**Launch steps** (domain, DNS, Search Console, GA4/GTM, consent, Business Profile, email, database, deployment, monitoring) are in **[SEO_LAUNCH_GUIDE.md](./SEO_LAUNCH_GUIDE.md)**.

## Stack
- Next.js 16 (App Router, React Server Components), TypeScript, Tailwind CSS v4.
- Lead API: zod validation, PostgreSQL (`pg`) and/or SMTP email (`nodemailer`).
- No CMS and no client-side state library. Content is plain TypeScript in `lib/content/`.

## Quick start
```bash
npm install
cp .env.example .env.local      # fill in what you have; everything is optional for local browsing
npm run dev                     # http://localhost:3000
```
Without `DATABASE_URL`, SMTP or `LEAD_FILE_STORAGE_PATH`, the quote form returns a clear "please contact us on WhatsApp/phone" fallback. It never fakes success.

For local form testing without real credentials:
```bash
node scripts/dev-smtp-catcher.mjs &                    # fake SMTP on 127.0.0.1:2525 → .data/mail/*.eml
SMTP_HOST=127.0.0.1 SMTP_PORT=2525 SMTP_SECURE=false SMTP_REQUIRE_TLS=false \
EMAIL_FROM="Test <no-reply@nanoshieldfabricglow.com>" LEAD_FILE_STORAGE_PATH=.data/leads npm run dev
```

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Next.js |
| `npm run typecheck` | TypeScript |
| `npm test` | Unit tests: WhatsApp links, canonical URL guard, consent, analytics PII filter, validation, spam, uploads |
| `npm run seo:audit -- <url>` | Crawls every sitemap URL. Checks titles/descriptions (length and uniqueness), canonical, robots, OG/Twitter, H1, JSON-LD, internal links, OG images, security headers and secret leaks |
| `npm run test:integration -- <url>` | Lead API end to end against a running server |
| `npm run test:browser -- <url>` | Real Chrome (`CHROME_PATH`): mobile layout, menu accessibility, form UX, console errors, screenshots |
| `npm run test:consent -- <url>` | Real Chrome: cookie consent + GA4 behaviour (needs a test build, see the guide §10) |
| `npm run leads -- list\|show\|status\|stats\|init` | Private lead-management CLI (PostgreSQL or JSONL) |
| `npm run og` / `npm run icons` | Regenerate social images / favicons from `public/images` and the logo |

## Project map
```
app/                     routes (pages, sitemap.ts, robots.ts, llms.txt, manifest, api/leads)
components/              layout, sections, forms, analytics (consent + tracking), seo (JSON-LD, breadcrumbs)
lib/site-config.ts       ★ verified business facts: phone, email, areas (address/hours/socials stay empty until verified)
lib/content/             services, areas, guides, FAQs
lib/seo.ts, schema.ts    metadata + structured data builders
lib/analytics/           consent, event names, PII filter, GA4/GTM switch
lib/leads/               validation, spam, uploads, storage, email
db/schema.sql            leads table (statuses: new, contacted, quotation_sent, follow_up, converted, closed)
scripts/                 seo-audit, leads CLI, OG/icon generators, dev SMTP catcher
tests/                   unit, integration, browser
```

## Ground rules for future edits
- Only put **verified** facts in `lib/site-config.ts` and in content. No invented addresses, branches, prices, durations, ratings or reviews.
- Every new page needs a unique title and description (via `buildMetadata` in `lib/seo.ts`) and an entry in `lib/routes.ts` for the sitemap. Then run `npm run seo:audit`.
- Analytics: call `trackEvent()` with allowed event names and parameters only. Never pass names, phone numbers, emails or messages.
- Never commit `.env*` files or `.data/` (customer data).
