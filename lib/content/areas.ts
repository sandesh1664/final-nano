import type { Faq } from './services';

/**
 * Service-area content for local SEO. Each city has its own original copy —
 * no templated "swap the city name" text. Nano Shield serves these cities;
 * no local branches, offices or local phone numbers are implied.
 */
export type Area = {
  slug: string;
  city: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string[];
  /** Service slugs highlighted for this city (in priority order). */
  services: { slug: string; note: string }[];
  localNeeds: { title: string; text: string }[];
  propertyTypes: string[];
  faqs: Faq[];
  updatedAt: string;
};

export const AREAS: Area[] = [
  {
    slug: 'dubai',
    city: 'Dubai',
    metaTitle: 'Sofa, Carpet & Mattress Cleaning Dubai | Nano Shield',
    metaDescription:
      'Sofa cleaning, mattress cleaning, carpet cleaning, tile cleaning, kitchen floor cleaning, fabric protection and nano coating in Dubai. Free quotation via WhatsApp.',
    headline: 'Professional cleaning & fabric protection in Dubai',
    intro: [
      'From high-rise apartments in Dubai Marina and Downtown to family villas in Arabian Ranches and Mirdif, Dubai homes share a common challenge: fine dust that finds its way indoors and settles into sofas, rugs and grout lines. Air-conditioned rooms that stay closed for much of the year also mean upholstery and mattresses rarely get a chance to air out.',
      'Nano Shield cleans and protects the soft furnishings and hard surfaces that take the most wear in Dubai homes, holiday rentals and offices. We visit your property, assess each surface and recommend a cleaning or protection approach that suits the material.',
    ],
    services: [
      { slug: 'sofa-cleaning', note: 'Fabric, velvet and linen sofas in apartments, villas and offices.' },
      { slug: 'mattress-cleaning', note: 'Popular before guests arrive and between holiday-home bookings.' },
      { slug: 'carpet-cleaning', note: 'Fitted carpets and area rugs that trap fine sand and dust.' },
      { slug: 'fabric-protection', note: 'Helpful for homes with children, pets or light-coloured fabrics.' },
      { slug: 'tile-grout-cleaning', note: 'Bathrooms, balconies and kitchen backsplashes.' },
      { slug: 'floor-cleaning', note: 'Deep kitchen floor cleaning for grease and residue build-up.' },
      { slug: 'nano-coating', note: 'Protective coating for suitable fabrics and tiled surfaces.' },
    ],
    localNeeds: [
      { title: 'Apartment-friendly visits', text: 'Many Dubai customers live in towers with building access rules. Let us know about parking, service lift bookings or access passes when you request a quote so the visit runs smoothly.' },
      { title: 'Holiday homes and rentals', text: 'Short-term rental hosts often need sofas and mattresses refreshed between stays. Share your property details and preferred timing and we will confirm what is possible.' },
      { title: 'Light fabrics and busy households', text: 'Cream and pastel upholstery is common in Dubai interiors. Cleaning followed by optional fabric protection can make day-to-day spills easier to manage.' },
    ],
    propertyTypes: ['Apartments and penthouses', 'Villas and townhouses', 'Holiday homes and short-term rentals', 'Offices and reception areas'],
    faqs: [
      { question: 'Which parts of Dubai do you cover?', answer: 'We serve customers across Dubai. Tell us your community or building when you contact us and we will confirm availability for your preferred date.' },
      { question: 'Do you provide mattress cleaning in Dubai?', answer: 'Yes. Mattress cleaning is one of our most requested services in Dubai, including for holiday homes between guest stays. Send us the number and sizes of mattresses to receive a quote.' },
      { question: 'Can you clean a sofa in a Dubai apartment with building access restrictions?', answer: 'Yes. We simply need to know any building requirements in advance, such as service lift bookings, parking or visitor registration, so we can plan the visit.' },
      { question: 'Do you offer nano coating in Dubai?', answer: 'Yes. Nano coating and fabric protection are available in Dubai for suitable fabrics and hard surfaces, usually applied straight after cleaning.' },
    ],
    updatedAt: '2026-12-03',
  },
  {
    slug: 'abu-dhabi',
    city: 'Abu Dhabi',
    metaTitle: 'Sofa & Carpet Cleaning Abu Dhabi | Fabric Protection | Nano Shield',
    metaDescription:
      'Sofa cleaning, carpet cleaning, mattress cleaning, floor cleaning and fabric protection in Abu Dhabi for villas, apartments and majlis seating. Request a free quote.',
    headline: 'Sofa, carpet & fabric care across Abu Dhabi',
    intro: [
      'Abu Dhabi homes often feature generous living spaces: large villas in Khalifa City and Al Reef, waterfront apartments on Al Reem and Saadiyat, and traditional majlis rooms furnished with long runs of floor seating and large carpets. These spaces are made for hosting, which means upholstery and rugs see heavy use.',
      'Nano Shield helps Abu Dhabi households and businesses keep their soft furnishings and floors looking cared for. We focus on careful, material-appropriate cleaning and offer fabric protection for pieces that need to stay presentable for guests.',
    ],
    services: [
      { slug: 'sofa-cleaning', note: 'Including majlis seating, sectionals and formal sitting rooms.' },
      { slug: 'carpet-cleaning', note: 'Large area rugs, majlis carpets and fitted carpets.' },
      { slug: 'mattress-cleaning', note: 'For family bedrooms, guest rooms and staff accommodation.' },
      { slug: 'fabric-protection', note: 'A practical option for frequently used hosting areas.' },
      { slug: 'floor-cleaning', note: 'Kitchens, corridors and large tiled living areas.' },
      { slug: 'tile-grout-cleaning', note: 'Bathrooms, kitchens and outdoor terraces.' },
    ],
    localNeeds: [
      { title: 'Majlis and hosting spaces', text: 'Majlis cushions, floor seating and large carpets are cleaned with attention to fabric type and colour stability, so traditional furnishings are treated with care.' },
      { title: 'Larger villas', text: 'For villas with several living rooms and bedrooms, sharing a list of items or a few photos helps us prepare an accurate quotation and plan the visit.' },
      { title: 'Protection for frequently used furniture', text: 'Where furniture is used daily by family and guests, fabric protection applied after cleaning can make spills easier to deal with.' },
    ],
    propertyTypes: ['Villas and compounds', 'Apartments', 'Majlis rooms', 'Offices and commercial seating'],
    faqs: [
      { question: 'Do you offer carpet cleaning in Abu Dhabi?', answer: 'Yes. We clean fitted carpets, area rugs and majlis carpets in Abu Dhabi. Approximate sizes or photos help us prepare your quotation.' },
      { question: 'Can you clean majlis seating?', answer: 'Yes. Majlis cushions and floor seating can be cleaned on site. We check the fabric and test colour stability before cleaning.' },
      { question: 'Do you provide floor cleaning in Abu Dhabi?', answer: 'Yes. We offer kitchen and hard floor cleaning in Abu Dhabi, including large tiled living areas. Let us know the floor type and approximate area.' },
      { question: 'Is fabric protection available in Abu Dhabi?', answer: 'Yes. Fabric protection can be applied in Abu Dhabi after sofa, carpet or mattress cleaning, once we confirm the fabric is suitable.' },
    ],
    updatedAt: '2026-12-03',
  },
  {
    slug: 'sharjah',
    city: 'Sharjah',
    metaTitle: 'Sofa, Carpet & Tile Cleaning Sharjah | Nano Shield',
    metaDescription:
      'Sofa cleaning, carpet cleaning, mattress cleaning, tile cleaning and fabric protection in Sharjah for family homes and apartments. Get a free quotation on WhatsApp.',
    headline: 'Home cleaning & fabric protection in Sharjah',
    intro: [
      'Sharjah is home to many families, from apartments in Al Majaz, Al Nahda and Al Khan to villas in areas such as Al Rahmaniya and Muwaileh. Family living means sofas, carpets and mattresses are in constant use, and kitchen and bathroom tiles quickly show the signs of a busy household.',
      'Nano Shield offers practical cleaning and protection services for Sharjah homes. We take time to understand what you need cleaned, explain what results are realistic, and suggest protection only where it adds real value.',
    ],
    services: [
      { slug: 'sofa-cleaning', note: 'Everyday family sofas, armchairs and dining chairs.' },
      { slug: 'carpet-cleaning', note: 'Living room rugs and children\u2019s room carpets.' },
      { slug: 'mattress-cleaning', note: 'Family and children\u2019s mattresses.' },
      { slug: 'tile-grout-cleaning', note: 'Kitchen and bathroom tiles and discoloured grout.' },
      { slug: 'fabric-protection', note: 'Extra help with spills in homes with young children.' },
    ],
    localNeeds: [
      { title: 'Family homes', text: 'Children and everyday family life mean more spills. We use products appropriate for each fabric and share simple tips for handling accidents between professional cleans.' },
      { title: 'Kitchen and bathroom tiles', text: 'Busy kitchens and bathrooms collect grease and soap residue in grout lines. Tile and grout cleaning can restore a much fresher look.' },
      { title: 'Clear, honest quotations', text: 'Tell us what needs cleaning — or send photos on WhatsApp — and we will explain the recommended service before you book.' },
    ],
    propertyTypes: ['Family apartments', 'Villas', 'Shared accommodation', 'Small offices'],
    faqs: [
      { question: 'Do you provide services in Sharjah?', answer: 'Yes. We provide sofa, carpet, mattress, tile and grout cleaning and fabric protection in Sharjah. Contact us with your area and preferred date to check availability.' },
      { question: 'Can you clean kitchen tiles in Sharjah?', answer: 'Yes. Tile and grout cleaning for kitchens and bathrooms is available in Sharjah. We use products suited to your tile type.' },
      { question: 'Is your cleaning suitable for homes with children?', answer: 'We choose products appropriate to each surface and explain drying and ventilation guidance so you know when furniture can be used again. Let us know about any specific sensitivities when booking.' },
      { question: 'How do I get a quote for sofa cleaning in Sharjah?', answer: 'Send a WhatsApp message or use the quotation form with the number of seats and fabric type. Photos help us give a more accurate quote.' },
    ],
    updatedAt: '2026-12-03',
  },
];

export function getArea(slug: string): Area | undefined {
  return AREAS.find((a) => a.slug === slug);
}

export const CITY_OPTIONS = [
  { value: 'Dubai', label: 'Dubai' },
  { value: 'Abu Dhabi', label: 'Abu Dhabi' },
  { value: 'Sharjah', label: 'Sharjah' },
  { value: 'Other UAE', label: 'Other emirate (please specify)' },
] as const;
