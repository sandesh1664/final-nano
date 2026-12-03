import { BUSINESS, absoluteUrl } from './site-config';
import { SERVICES } from './content/services';
import { AREAS } from './content/areas';
import { GUIDES } from './content/guides';
import { GENERAL_FAQS } from './content/faqs';

/**
 * llms.txt / llms-full.txt generated from the same content that powers the
 * HTML pages, so business information stays consistent everywhere.
 * Only public information is included. llms.txt is an emerging convention —
 * it does not guarantee indexing or ranking by any AI or search system.
 */

const contactBlock = () =>
  [
    `- Website: ${BUSINESS.url}`,
    `- Phone: ${BUSINESS.phoneDisplay} (${BUSINESS.phoneE164})`,
    `- WhatsApp: https://wa.me/${BUSINESS.whatsappNumber}`,
    `- Additional phone: ${BUSINESS.secondaryPhoneDisplay} (${BUSINESS.secondaryPhoneE164})`,
    `- Email: ${BUSINESS.email}`,
    `- Service areas: ${BUSINESS.serviceAreas.map((a) => a.name).join(', ')} (United Arab Emirates) — mobile service at the customer's property`,
    ...(BUSINESS.address
      ? [`- Address: ${BUSINESS.address.streetAddress}, ${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion}, United Arab Emirates`]
      : []),
  ].join('\n');

export function buildLlmsTxt(): string {
  return `# ${BUSINESS.name}

> ${BUSINESS.description} Quotations are free and can be requested via WhatsApp, phone, email or the website form.

${BUSINESS.name} (also "${BUSINESS.shortName}") combines deep cleaning ("Fabric Glow") with optional protective treatments ("Nano Shield") such as fabric protection and nano coating, applied after cleaning on suitable surfaces.

## Contact
${contactBlock()}

## Main pages
- [Home](${absoluteUrl('/')}): One-page overview — about, eight services, illustrative before/after comparisons, process, UAE coverage and the quotation form (${absoluteUrl('/#quote')})
- [Services](${absoluteUrl('/services')}): All cleaning and protection services
- [Service areas](${absoluteUrl('/areas')}): Dubai, Abu Dhabi and Sharjah
- [FAQ](${absoluteUrl('/faq')}): Frequently asked questions

## Services
${SERVICES.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary}`).join('\n')}

## Service areas
${AREAS.map((a) => `- [${a.city}](${absoluteUrl(`/areas/${a.slug}`)}): ${a.services.map((x) => SERVICES.find((s) => s.slug === x.slug)?.name).filter(Boolean).join(', ')}`).join('\n')}

## Key FAQs
${GENERAL_FAQS.slice(0, 6).map((f) => `- ${f.question} ${f.answer}`).join('\n')}

## Guides
${GUIDES.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.excerpt}`).join('\n')}

## Optional
- [Full content summary](${absoluteUrl('/llms-full.txt')}): Detailed plain-text version of the public website content
- [Sitemap](${absoluteUrl('/sitemap.xml')})
- [Privacy policy](${absoluteUrl('/privacy-policy')})
`;
}

export function buildLlmsFullTxt(): string {
  const services = SERVICES.map(
    (s) => `### ${s.name}
URL: ${absoluteUrl(`/services/${s.slug}`)}
Available in: ${AREAS.filter((a) => s.areas.includes(a.slug)).map((a) => a.city).join(', ')}

${s.summary}

${s.intro.join('\n\n')}

Suitable for:
${s.suitableFor.map((x) => `- ${x}`).join('\n')}

Process:
${s.process.map((p, i) => `${i + 1}. ${p.title}: ${p.text}`).join('\n')}

Good to know:
${s.goodToKnow.map((x) => `- ${x}`).join('\n')}

FAQs:
${s.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}
`,
  ).join('\n');

  const areas = AREAS.map(
    (a) => `### ${a.city}
URL: ${absoluteUrl(`/areas/${a.slug}`)}

${a.intro.join('\n\n')}

Services offered in ${a.city}:
${a.services.map((x) => `- ${SERVICES.find((s) => s.slug === x.slug)?.name}: ${x.note}`).join('\n')}

Local considerations:
${a.localNeeds.map((n) => `- ${n.title}: ${n.text}`).join('\n')}

Property types: ${a.propertyTypes.join(', ')}

FAQs:
${a.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}
`,
  ).join('\n');

  const guides = GUIDES.map(
    (g) => `### ${g.title}
URL: ${absoluteUrl(`/guides/${g.slug}`)}
Updated: ${g.updatedAt}

${g.sections.map((s) => `#### ${s.heading}\n${s.paragraphs.join('\n\n')}${s.list ? `\n${s.list.map((l) => `- ${l}`).join('\n')}` : ''}`).join('\n\n')}
`,
  ).join('\n');

  return `# ${BUSINESS.name} — Full Website Content Summary

> Plain-text summary of the public content on ${BUSINESS.url}. Generated from the same source as the website pages. Contains no private customer information.

## Company
- Name: ${BUSINESS.name}
- Short name: ${BUSINESS.shortName}
- Tagline: ${BUSINESS.tagline}
- Description: ${BUSINESS.description}
- Language: English (UAE)
- Country: ${BUSINESS.country}

## Contact
${contactBlock()}

## How to request a quotation
1. Send a WhatsApp message to ${BUSINESS.phoneDisplay}, call, email ${BUSINESS.email}, or use the form at ${absoluteUrl('/#quote')}.
2. Share what needs cleaning, the approximate size or quantity, the material if known, and your city. Photos are optional.
3. Nano Shield replies with a free, no-obligation quotation and arranges an appointment.

Pricing and appointment duration depend on the items, materials and condition, and are confirmed in each quotation.

## Cleaning vs protection
Cleaning removes soil, stains and residue already on a surface. Fabric protection and nano coating are applied afterwards to clean, dry, suitable surfaces to reduce absorption so spills can be blotted or wiped away more easily. Protection does not make any surface stain-proof, and its durability depends on use and care.

## Services
${services}
## Service areas
Nano Shield is a mobile service visiting customers' properties. No branch offices are implied in the cities below.

${areas}
## General FAQs
${GENERAL_FAQS.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}

## Care guides
${guides}`;
}
