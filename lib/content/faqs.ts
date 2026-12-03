import type { Faq } from './services';

/**
 * General FAQs rendered as plain HTML on /faq (and summarised on the homepage).
 * Answers avoid fixed prices, guaranteed durations and unverified claims.
 * Have the business owner review these answers before launch.
 */
export const GENERAL_FAQS: (Faq & { links?: { href: string; label: string }[] })[] = [
  {
    question: 'What types of sofas can Nano Shield clean?',
    answer:
      'We clean most fabric upholstery, including cotton, linen, velvet, chenille and microfibre sofas, sectionals, armchairs, dining chairs and majlis seating. Delicate or specialist fabrics are inspected first so we can confirm a safe cleaning method before we begin.',
    links: [{ href: '/services/sofa-cleaning', label: 'Sofa & upholstery cleaning' }],
  },
  {
    question: 'Do you provide mattress cleaning in Dubai?',
    answer:
      'Yes. Mattress cleaning is available in Dubai, Abu Dhabi and Sharjah for single, double, queen and king mattresses as well as children\u2019s mattresses and toppers.',
    links: [
      { href: '/services/mattress-cleaning', label: 'Mattress cleaning' },
      { href: '/areas/dubai', label: 'Services in Dubai' },
    ],
  },
  {
    question: 'Can fabric protection be applied after cleaning?',
    answer:
      'Yes, and that is the recommended order. Protection is applied to clean, dry fabric, so it is usually the final step of a sofa, carpet or mattress cleaning appointment. It helps spills bead on the surface for longer but does not make fabric stain-proof.',
    links: [{ href: '/services/fabric-protection', label: 'Fabric protection' }],
  },
  {
    question: 'Do you offer carpet cleaning in Abu Dhabi?',
    answer:
      'Yes. We clean fitted carpets, area rugs and majlis carpets in Abu Dhabi. Approximate sizes or a few photos help us prepare an accurate quotation.',
    links: [
      { href: '/services/carpet-cleaning', label: 'Carpet & rug cleaning' },
      { href: '/areas/abu-dhabi', label: 'Services in Abu Dhabi' },
    ],
  },
  {
    question: 'Do you provide services in Sharjah?',
    answer:
      'Yes. Sofa, carpet, mattress, tile and grout cleaning and fabric protection are available in Sharjah. Share your area and preferred date and we will confirm availability.',
    links: [{ href: '/areas/sharjah', label: 'Services in Sharjah' }],
  },
  {
    question: 'How can I request a quotation?',
    answer:
      'You can send us a WhatsApp message, call us, email us or complete the quotation form on our contact page. Tell us what needs cleaning, the approximate size or quantity and your city. Photos are optional but help us quote more accurately. Quotations are free and there is no obligation to book.',
    links: [{ href: '/contact', label: 'Request a free quotation' }],
  },
  {
    question: 'What is the difference between cleaning and protective coating?',
    answer:
      'Cleaning removes dirt, stains and residue that are already on a surface. A protective coating or fabric protection is applied afterwards to help the clean surface resist future spills and soiling. Cleaning restores; protection helps you maintain the result.',
    links: [{ href: '/guides/cleaning-vs-fabric-protection', label: 'Cleaning vs fabric protection guide' }],
  },
  {
    question: 'How long does a cleaning appointment take?',
    answer:
      'It depends on the number of items, their size, the materials and their condition. We give you an estimated time together with your quotation once we know what needs cleaning.',
  },
  {
    question: 'Can you clean kitchen tiles and grout?',
    answer:
      'Yes. We clean ceramic and porcelain kitchen floors, backsplashes and grout lines using products suited to the surface. Natural stone such as marble needs different care, so please mention it when you contact us.',
    links: [
      { href: '/services/tile-grout-cleaning', label: 'Tile & grout cleaning' },
      { href: '/services/floor-cleaning', label: 'Kitchen & floor cleaning' },
    ],
  },
  {
    question: 'How do I book a service through WhatsApp?',
    answer:
      'Tap any WhatsApp button on this website. A message opens with your service and city already filled in — add any details or photos and send it. Our team replies to confirm the details, provide a quotation and arrange a suitable appointment.',
  },
];
