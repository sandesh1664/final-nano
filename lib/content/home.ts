/**
 * Homepage (one-page experience) content.
 *
 * Copy rules: no prices, durations, guarantees, certifications, team sizes or founding
 * history — none of these have been verified. Protection is described as helping surfaces
 * resist spills, never as making anything stain-proof.
 */

export type ShowcaseService = {
  slug: string; // matches lib/content/services.ts (detail page + form value)
  index: string;
  name: string;
  short: string;
  involves: string;
  issues: string[];
  method: string;
  protection: { available: boolean; text: string };
  image: { src: string; alt: string };
  icon: 'sofa' | 'bed' | 'rug' | 'curtains' | 'grid' | 'chef' | 'chair' | 'shield';
};

export const SHOWCASE_SERVICES: ShowcaseService[] = [
  {
    slug: 'sofa-cleaning',
    index: '01',
    name: 'Sofa & Upholstery Cleaning',
    short: 'Sofas, sectionals, armchairs and majlis seating',
    involves: 'Deep cleaning of fabric sofas, sectionals, armchairs, ottomans and majlis seating, with the method matched to each fabric.',
    issues: ['Body-oil soiling on seats and arms', 'Food and drink marks', 'Dust trapped in seams and cushions', 'Dull, flattened fabric'],
    method: 'Fabric check and colour test, dry soil removal, targeted pre-treatment, controlled-moisture cleaning, then grooming and drying advice.',
    protection: { available: true, text: 'Optional fabric protection can be applied after cleaning on suitable fabrics.' },
    image: { src: '/images/hero-luxury-living-room.jpg', alt: 'Navy velvet sofa with cream cushions in a bright, clean living room' },
    icon: 'sofa',
  },
  {
    slug: 'mattress-cleaning',
    index: '02',
    name: 'Mattress Cleaning',
    short: 'Single, double, king and children’s mattresses',
    involves: 'Hygienic surface cleaning for mattresses of every size, focusing on the sleeping surface, edges and seams.',
    issues: ['Dust and surface build-up', 'Sweat and tide-mark staining', 'Everyday spills and marks', 'Odour from surface soiling'],
    method: 'Inspection, thorough vacuuming of the surface and seams, spot pre-treatment, careful low-moisture cleaning and airing advice.',
    protection: { available: true, text: 'A protective treatment can be added on suitable mattress fabrics.' },
    image: { src: '/images/bedroom-mattress.jpg', alt: 'Bright bedroom with a freshly made bed and clean mattress' },
    icon: 'bed',
  },
  {
    slug: 'carpet-cleaning',
    index: '03',
    name: 'Carpet & Rug Cleaning',
    short: 'Fitted carpets, area rugs and majlis carpets',
    involves: 'Cleaning for fitted carpets, area rugs and majlis carpets that lifts embedded dust and fine sand and refreshes the pile.',
    issues: ['Fine sand and dust deep in the pile', 'Traffic lanes and greying', 'Coffee, juice and food spills', 'Matted, flattened fibres'],
    method: 'Fibre identification, dry soil extraction, pre-treatment of traffic areas and spots, cleaning suited to the fibre, then pile grooming.',
    protection: { available: true, text: 'Fabric protection is available for suitable carpets and rugs.' },
    image: { src: '/images/carpet-detail.jpg', alt: 'Clean cream and gold patterned wool rug on a marble floor' },
    icon: 'rug',
  },
  {
    slug: 'curtain-cleaning',
    index: '04',
    name: 'Curtain & Fabric Cleaning',
    short: 'Curtains, drapes, sheers and soft furnishings',
    involves: 'Care for curtains, drapes, sheers, blinds and cushions, chosen around the fabric, the lining and how they are hung.',
    issues: ['Dust settled in folds and pleats', 'Grey hems near the floor', 'Marks from hands and pets', 'Dull fabric in sunlit rooms'],
    method: 'Fabric, lining and care-label check, dust removal from folds, spot pre-treatment and gentle cleaning appropriate to the material.',
    protection: { available: true, text: 'Suitable soft furnishings can receive fabric protection after cleaning.' },
    image: { src: '/images/curtains.jpg', alt: 'Floor-length ivory sheer curtains and champagne drapes in a bright villa living room' },
    icon: 'curtains',
  },
  {
    slug: 'tile-grout-cleaning',
    index: '05',
    name: 'Tile & Grout Cleaning',
    short: 'Kitchens, bathrooms, balconies and living areas',
    involves: 'Detailed cleaning of ceramic and porcelain tiles and the grout lines between them, indoors and on balconies.',
    issues: ['Darkened, discoloured grout', 'Soap and limescale film', 'Grease on kitchen tiles', 'Ingrained dirt in textured tiles'],
    method: 'Tile and grout assessment, grout-line pre-treatment, agitation along every joint, residue removal and a clean rinse.',
    protection: { available: true, text: 'Protective sealing or coating can help suitable grout and tiles resist future staining.' },
    image: { src: '/images/kitchen-tiles.jpg', alt: 'Clean porcelain kitchen floor tiles with even grout lines' },
    icon: 'grid',
  },
  {
    slug: 'floor-cleaning',
    index: '06',
    name: 'Kitchen Floor Cleaning',
    short: 'Kitchen floors and other hard floors',
    involves: 'Deep cleaning for kitchen floors and other hard floors where grease, sticky residue and dirt build up beyond what daily mopping removes.',
    issues: ['Greasy film near the hob', 'Sticky residue and spills', 'Dirty grout lines', 'Loss of natural sheen'],
    method: 'Surface identification, degreasing pre-treatment, machine or hand agitation suited to the floor, residue extraction and rinse.',
    protection: { available: true, text: 'Suitable tiled floors can be protected with a coating after cleaning.' },
    image: { src: '/images/floor-cleaning.jpg', alt: 'Bright open-plan villa kitchen and dining area with a clean light grey porcelain floor' },
    icon: 'chef',
  },
  {
    slug: 'dining-chair-cleaning',
    index: '07',
    name: 'Dining Chair Cleaning',
    short: 'Upholstered dining chairs, benches and seat pads',
    involves: 'Focused cleaning of upholstered dining chairs, where food, drink and hands leave marks on seats, backs and edges.',
    issues: ['Food and sauce marks', 'Drink spills on seats', 'Hand marks on backrests', 'Crumbs in seams and piping'],
    method: 'Fabric and frame check, crumb and dust removal, targeted pre-treatment, careful cleaning that protects wooden or metal frames.',
    protection: { available: true, text: 'Fabric protection is especially helpful for dining chairs in busy family homes.' },
    image: { src: '/images/dining-chairs.jpg', alt: 'Six light taupe upholstered dining chairs around a walnut table in an elegant villa dining room' },
    icon: 'chair',
  },
  {
    slug: 'nano-coating',
    index: '08',
    name: 'Nano Coating & Surface Protection',
    short: 'Protective treatments for fabrics and hard surfaces',
    involves: 'Thin protective treatments for suitable fabrics, tiles and hard surfaces, applied after cleaning to help liquids stay on the surface.',
    issues: ['Spills soaking into fabric', 'Grout that stains easily', 'High-use family furniture', 'Light-coloured upholstery'],
    method: 'Surface consultation, cleaning and drying first, even application to the product requirements, then curing and care guidance.',
    protection: { available: true, text: 'This is the protection service itself — we confirm suitability for every surface before applying.' },
    image: { src: '/images/nano-coating-surface.jpg', alt: 'Water droplets beading on a protected porcelain tile surface beside a grout line' },
    icon: 'shield',
  },
];

export type Comparison = {
  id: string;
  label: string;
  title: string;
  text: string;
  serviceSlug: string;
  before: { src: string; alt: string; label?: string };
  after: { src: string; alt: string; label?: string };
  /** Shown for comparisons that illustrate protection rather than cleaning. */
  note?: string;
};

/**
 * ILLUSTRATIVE demonstration images (AI-generated "after" photos with a digitally simulated
 * "before" of the same image). They are NOT Nano Shield customer results and are labelled
 * as such on the page. Replace with genuine, consented project photos when available.
 */
export const COMPARISONS: Comparison[] = [
  {
    id: 'sofa',
    label: 'Sofa',
    title: 'Sofa Cleaning',
    text: 'Seat cushions and arms collect body oils, dust and spills that slowly grey the fabric. Cleaning matched to the fabric lifts that soiling and refreshes the colour.',
    serviceSlug: 'sofa-cleaning',
    before: { src: '/images/ba/sofa-before.jpg', alt: 'Illustration: linen sofa seat and arm with greyish soiling and coffee marks' },
    after: { src: '/images/ba/sofa-after.jpg', alt: 'Illustration: the same linen sofa seat and arm looking clean and even in colour' },
  },
  {
    id: 'mattress',
    label: 'Mattress',
    title: 'Mattress Cleaning',
    text: 'Mattresses gather dust, sweat and tide marks that are hidden under the sheets. Surface cleaning and spot treatment help restore a fresher sleeping surface.',
    serviceSlug: 'mattress-cleaning',
    before: { src: '/images/ba/mattress-before.jpg', alt: 'Illustration: white quilted mattress with yellowish sweat stains and tide marks' },
    after: { src: '/images/ba/mattress-after.jpg', alt: 'Illustration: the same quilted mattress looking clean and bright' },
  },
  {
    id: 'carpet',
    label: 'Carpet',
    title: 'Carpet Cleaning',
    text: 'Fine sand and everyday traffic dull a rug long before it looks dirty. Dry soil extraction and fibre-appropriate cleaning bring back the pattern and pile.',
    serviceSlug: 'carpet-cleaning',
    before: { src: '/images/ba/carpet-before.jpg', alt: 'Illustration: patterned wool rug with traffic soiling and a coffee stain' },
    after: { src: '/images/ba/carpet-after.jpg', alt: 'Illustration: the same patterned rug looking clean with a fresh, even pile' },
  },
  {
    id: 'kitchen',
    label: 'Kitchen Floor',
    title: 'Kitchen Floor Cleaning',
    text: 'Grease and sticky residue build up in front of cabinets and cookers. A degreasing deep clean removes the film so the floor looks bright again.',
    serviceSlug: 'floor-cleaning',
    before: { src: '/images/ba/kitchen-before.jpg', alt: 'Illustration: kitchen tile floor with greasy film, smears and dirty grout' },
    after: { src: '/images/ba/kitchen-after.jpg', alt: 'Illustration: the same kitchen floor clean with an even natural sheen' },
  },
  {
    id: 'grout',
    label: 'Tile & Grout',
    title: 'Tile & Grout Cleaning',
    text: 'Porous grout darkens with dirt, soap and moisture. Cleaning along every joint lifts the discolouration and evens out the finish.',
    serviceSlug: 'tile-grout-cleaning',
    before: { src: '/images/ba/grout-before.jpg', alt: 'Illustration: white tiles with dark, stained grout lines' },
    after: { src: '/images/ba/grout-after.jpg', alt: 'Illustration: the same white tiles with clean, light grout lines' },
  },
  {
    id: 'protection',
    label: 'Fabric Protection',
    title: 'Fabric Protection',
    text: 'Protection is about what happens next. On untreated fabric a spill soaks straight in; on suitably protected fabric it tends to stay on the surface for longer, giving you time to blot it away.',
    serviceSlug: 'fabric-protection',
    before: { src: '/images/ba/protection-before.jpg', alt: 'Illustration: coffee soaked into untreated beige fabric as a dark stain', label: 'Untreated' },
    after: { src: '/images/ba/protection-after.jpg', alt: 'Illustration: coffee droplets beading on the surface of protected beige fabric', label: 'Protected' },
    note: 'This comparison illustrates how a protective treatment changes the way liquids behave — it is not a cleaning result. Protection helps fabrics resist spills; it does not make them stain-proof, and spills should still be blotted promptly.',
  },
];

export const PROCESS_STEPS = [
  { n: '01', title: 'Inspect', text: 'Understand the material and surface condition.', icon: 'search' },
  { n: '02', title: 'Prepare', text: 'Select an appropriate cleaning approach.', icon: 'sliders' },
  { n: '03', title: 'Clean', text: 'Carry out the suitable professional cleaning treatment.', icon: 'sparkles' },
  { n: '04', title: 'Protect', text: 'Apply optional suitable protective treatments where requested and appropriate.', icon: 'shield' },
  { n: '05', title: 'Complete', text: 'Review the finished work and provide care guidance.', icon: 'check' },
] as const;

export const ABOUT_POINTS = [
  { title: 'Our approach', text: 'We treat surface care as a craft. Every visit starts by looking closely at what is in front of us — the fibre, the finish, the wear — before any product touches it.' },
  { title: 'Material-specific care', text: 'Velvet is not linen, and porcelain is not natural stone. Methods, products and moisture levels are chosen for each material rather than applied the same way everywhere.' },
  { title: 'Cleaning, then protection', text: 'Cleaning restores what is already there. Optional protective treatments then help suitable fabrics and surfaces resist the next spill — and we are clear about what they can and cannot do.' },
  { title: 'Customer-focused', text: 'Clear quotations, honest expectations about difficult stains, and practical aftercare advice so your interiors stay beautiful for longer.' },
  { title: 'Committed to the UAE', text: 'Our work is shaped by UAE living: fine dust, long air-conditioned months, light-coloured interiors and busy family homes across Dubai, Abu Dhabi and Sharjah.' },
];

export const WHY_POINTS = [
  { title: 'Material-conscious cleaning', text: 'Fabric and surface checks come first, so the method suits the material.' },
  { title: 'Tailored surface treatments', text: 'Cleaning and protection recommended per item — not one package for everything.' },
  { title: 'Professional attention to detail', text: 'Seams, piping, grout lines and edges get the same care as the obvious areas.' },
  { title: 'Convenient booking', text: 'Request a quote on WhatsApp, by phone or through the form — no account needed.' },
  { title: 'UAE service coverage', text: 'One point of contact for homes and businesses in Dubai, Abu Dhabi and Sharjah.' },
  { title: 'Clear quotations', text: 'Your quotation sets out what is included before any work begins.' },
];

export const COVERAGE = [
  {
    slug: 'dubai',
    city: 'Dubai',
    text: 'Apartments, villas, holiday homes and offices — from towers with service-lift bookings to family villas where sofas and rugs see daily use.',
    categories: ['Sofa & upholstery', 'Mattresses', 'Carpets & rugs', 'Curtains', 'Tile & grout', 'Kitchen floors', 'Fabric protection & nano coating'],
  },
  {
    slug: 'abu-dhabi',
    city: 'Abu Dhabi',
    text: 'Villas, apartments and majlis spaces across the capital, where generous seating, large carpets and light fabrics deserve careful, material-first cleaning.',
    categories: ['Majlis & sofa seating', 'Carpets & rugs', 'Mattresses', 'Dining chairs', 'Tile & grout', 'Kitchen floors', 'Surface protection'],
  },
  {
    slug: 'sharjah',
    city: 'Sharjah',
    text: 'Family homes and apartments where busy kitchens, children and everyday spills make cleaning plus optional protection a practical combination.',
    categories: ['Sofas & dining chairs', 'Mattresses', 'Carpets', 'Kitchen floors', 'Tile & grout', 'Curtains', 'Fabric protection'],
  },
];

/** A short selection of general FAQs for the homepage (full list on /faq). */
export const HOME_FAQ_QUESTIONS = [
  'How can I request a quotation?',
  'What is the difference between cleaning and protective coating?',
  'Can fabric protection be applied after cleaning?',
  'Do you provide services in Sharjah?',
  'How long does a cleaning appointment take?',
  'How do I book a service through WhatsApp?',
];
