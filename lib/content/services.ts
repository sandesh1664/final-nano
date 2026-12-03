/**
 * Service content. All copy is original and deliberately avoids fixed prices,
 * guaranteed durations and unverified technical performance claims.
 * `updatedAt` feeds the sitemap `lastModified` value — update it whenever the
 * page content changes.
 */

export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  name: string;
  /** Lower-case phrase used inside sentences and WhatsApp messages. */
  phrase: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string[];
  suitableFor: string[];
  process: { title: string; text: string }[];
  goodToKnow: string[];
  faqs: Faq[];
  image: { src: string; alt: string };
  relatedGuides: string[];
  relatedServices: string[];
  /** City slugs where this service is offered. */
  areas: string[];
  updatedAt: string;
};

const ALL_AREAS = ['dubai', 'abu-dhabi', 'sharjah'];

export const SERVICES: Service[] = [
  {
    slug: 'sofa-cleaning',
    name: 'Sofa & Upholstery Cleaning',
    phrase: 'sofa cleaning',
    metaTitle: 'Sofa Cleaning Dubai, Abu Dhabi & Sharjah | Nano Shield',
    metaDescription:
      'Professional sofa and upholstery cleaning for fabric, velvet, linen and leather-look sofas in Dubai, Abu Dhabi and Sharjah. Request a free quotation on WhatsApp.',
    summary:
      'Deep cleaning for fabric sofas, sectionals, armchairs, dining chairs and majlis seating, using methods chosen for each fabric type.',
    intro: [
      'A sofa collects far more than visible stains. Body oils, dust, food crumbs and everyday spills settle into the fibres and cushions, slowly dulling the colour and leaving the fabric feeling flat. Our upholstery cleaning service is designed to lift that build-up while respecting the fabric your furniture is made from.',
      'Every sofa is different, so we start by checking the fabric, its care label where available, and the areas that need the most attention. The cleaning method is then matched to the material rather than applying the same approach to every piece of furniture.',
    ],
    suitableFor: [
      'Fabric sofas, sectionals and corner units',
      'Velvet, linen, chenille and microfibre upholstery',
      'Armchairs, ottomans and dining chairs',
      'Majlis seating and floor cushions',
      'Upholstered headboards',
      'Office and hospitality seating',
    ],
    process: [
      { title: 'Fabric inspection', text: 'We identify the fabric type, check colour stability in a hidden area and note stains, high-traffic areas and any existing damage.' },
      { title: 'Dry soil removal', text: 'Loose dust and debris are vacuumed from the surface, seams and crevices before any moisture is introduced.' },
      { title: 'Targeted pre-treatment', text: 'Marks and soiled areas are pre-treated with products appropriate for the fabric.' },
      { title: 'Deep cleaning', text: 'The upholstery is cleaned using a method suited to the material, with care taken to control moisture.' },
      { title: 'Finishing and advice', text: 'The pile is groomed and we share practical drying and aftercare guidance.' },
    ],
    goodToKnow: [
      'Some stains, such as old ink, dye transfer or bleach marks, may not be fully removable. We will tell you honestly what to expect after inspecting the fabric.',
      'Drying time depends on the fabric, the room ventilation and the air conditioning, so we advise on this at the appointment.',
      'Fabric protection can be applied after cleaning to help with future spills.',
    ],
    faqs: [
      { question: 'What types of sofas can you clean?', answer: 'We clean most fabric upholstery including cotton, linen, velvet, chenille and microfibre, as well as sectionals, armchairs, dining chairs and majlis seating. Delicate or specialist fabrics are inspected first so we can confirm the safest approach before starting.' },
      { question: 'Can you remove every stain from my sofa?', answer: 'Many everyday stains respond well to professional cleaning, but some marks — for example permanent dye transfer or old set-in stains — may only lighten. We assess the stains during the visit and give you a realistic expectation.' },
      { question: 'Should I add fabric protection after sofa cleaning?', answer: 'Fabric protection is optional. It is most useful for households with children, pets or frequently used furniture because it helps spills sit on the surface for longer, giving you more time to blot them away.' },
    ],
    image: { src: '/images/hero-luxury-living-room.jpg', alt: 'Navy velvet sofa with cream cushions in a bright, clean living room' },
    relatedGuides: ['how-to-maintain-fabric-sofas', 'cleaning-vs-fabric-protection'],
    relatedServices: ['fabric-protection', 'carpet-cleaning', 'mattress-cleaning'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-03',
  },
  {
    slug: 'mattress-cleaning',
    name: 'Mattress Cleaning',
    phrase: 'mattress cleaning',
    metaTitle: 'Mattress Cleaning Dubai, Abu Dhabi & Sharjah | Nano Shield',
    metaDescription:
      'Professional mattress cleaning for homes, apartments and holiday rentals in Dubai, Abu Dhabi and Sharjah. Thorough surface cleaning and stain treatment. Get a free quote.',
    summary:
      'Hygienic mattress cleaning that removes dust and surface build-up and treats common marks, for single, double, king and children\u2019s mattresses.',
    intro: [
      'We spend a large part of our lives in bed, yet mattresses are rarely cleaned. Over time they gather dust, skin flakes, perspiration and occasional spills that a sheet change alone does not remove.',
      'Our mattress cleaning service focuses on the sleeping surface and sides of the mattress. We remove dry soil, treat visible marks with suitable products and keep moisture under control so the mattress can dry properly.',
    ],
    suitableFor: [
      'Single, double, queen and king mattresses',
      'Children\u2019s and cot mattresses',
      'Mattress toppers',
      'Holiday home and short-term rental bedrooms',
      'Upholstered bed bases and headboards',
    ],
    process: [
      { title: 'Condition check', text: 'We look at the mattress fabric, any stains and the overall condition before cleaning.' },
      { title: 'Thorough vacuuming', text: 'Dust and loose particles are removed from the top, sides and seams.' },
      { title: 'Stain treatment', text: 'Visible marks are pre-treated with products appropriate for the mattress fabric.' },
      { title: 'Surface cleaning', text: 'The surface is cleaned with controlled moisture to avoid soaking the inner layers.' },
      { title: 'Drying guidance', text: 'We explain how best to ventilate the room before the bed is made up again.' },
    ],
    goodToKnow: [
      'Older stains, such as sweat or liquid marks that have been left for a long time, may lighten rather than disappear completely.',
      'We recommend allowing the mattress to dry fully before fitting a protector and sheets. We will advise on timing during the visit.',
      'A washable mattress protector helps keep the mattress cleaner between professional cleans.',
    ],
    faqs: [
      { question: 'Do you provide mattress cleaning in Dubai?', answer: 'Yes. Mattress cleaning is available in Dubai, as well as in Abu Dhabi and Sharjah. Send us the number and sizes of mattresses on WhatsApp or through the quotation form and we will confirm availability.' },
      { question: 'Do I need to remove the sheets before you arrive?', answer: 'It helps if bedding, protectors and pillows are removed before the appointment so we can start straight away, but we can assist on the day if needed.' },
      { question: 'Can you clean both sides of the mattress?', answer: 'Where the mattress is designed to be flipped and can be safely turned, both sides can be cleaned. Let us know when requesting your quotation.' },
    ],
    image: { src: '/images/bedroom-mattress.jpg', alt: 'Bright bedroom with a freshly made bed and clean mattress' },
    relatedGuides: ['why-regular-mattress-cleaning-matters'],
    relatedServices: ['sofa-cleaning', 'fabric-protection', 'carpet-cleaning'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-03',
  },
  {
    slug: 'carpet-cleaning',
    name: 'Carpet & Rug Cleaning',
    phrase: 'carpet cleaning',
    metaTitle: 'Carpet & Rug Cleaning Dubai, Abu Dhabi & Sharjah | Nano Shield',
    metaDescription:
      'Carpet and rug cleaning for wall-to-wall carpets, area rugs and majlis carpets in Dubai, Abu Dhabi and Sharjah. Fibre-appropriate cleaning. Request a free quotation.',
    summary:
      'Cleaning for fitted carpets, area rugs and majlis carpets that lifts embedded dust and sand and refreshes the pile.',
    intro: [
      'Fine sand and dust are part of daily life in the UAE, and carpets act like a filter, trapping particles deep in the pile. Over time this grit wears down the fibres, and high-traffic paths begin to look grey and flattened.',
      'We clean fitted carpets and loose rugs on site, choosing a method based on the fibre, construction and condition of each piece. Wool, synthetic and blended carpets all need slightly different handling.',
    ],
    suitableFor: [
      'Wall-to-wall carpets in homes and offices',
      'Wool, synthetic and blended area rugs',
      'Majlis carpets and runners',
      'Bedroom and children\u2019s room carpets',
      'Stair and corridor carpets',
    ],
    process: [
      { title: 'Fibre identification', text: 'We check the fibre and construction and test colour stability before cleaning.' },
      { title: 'Dry soil extraction', text: 'Thorough vacuuming removes as much sand and grit as possible from the base of the pile.' },
      { title: 'Spot and traffic-lane treatment', text: 'Heavily used areas and visible spots are pre-treated.' },
      { title: 'Cleaning', text: 'The carpet is cleaned using a method suited to the fibre, with moisture kept under control.' },
      { title: 'Grooming', text: 'The pile is groomed to help it dry evenly and look uniform.' },
    ],
    goodToKnow: [
      'Antique, silk and hand-knotted rugs may need specialist care. Please mention these when you contact us so we can advise before the visit.',
      'Furniture can usually be worked around; let us know about heavy items in advance.',
      'Fibre damage, fading and wear from foot traffic cannot be reversed by cleaning.',
    ],
    faqs: [
      { question: 'Do you offer carpet cleaning in Abu Dhabi?', answer: 'Yes. We provide carpet and rug cleaning in Abu Dhabi, Dubai and Sharjah. Share approximate carpet sizes or photos when you request a quote so we can plan the visit.' },
      { question: 'Can you clean wool rugs?', answer: 'Yes, wool rugs can be cleaned with wool-appropriate products and careful moisture control. Silk or antique rugs should be mentioned in advance because they may require specialist treatment.' },
      { question: 'Do you clean carpets on site?', answer: 'Our standard service is carried out at your property. If a rug needs a different approach, we will discuss the options with you first.' },
    ],
    image: { src: '/images/carpet-detail.jpg', alt: 'Clean cream and gold patterned wool rug on a marble floor' },
    relatedGuides: ['how-to-care-for-carpets'],
    relatedServices: ['sofa-cleaning', 'fabric-protection', 'floor-cleaning'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-03',
  },
  {
    slug: 'fabric-protection',
    name: 'Fabric Protection',
    phrase: 'fabric protection',
    metaTitle: 'Fabric Protection Dubai, Abu Dhabi & Sharjah | Nano Shield',
    metaDescription:
      'Fabric protection treatment for sofas, chairs, rugs and mattresses in Dubai, Abu Dhabi and Sharjah. Applied after cleaning to help resist everyday spills. Free quote.',
    summary:
      'A protective treatment applied to clean upholstery, rugs and carpets to help liquids bead on the surface so spills can be blotted away more easily.',
    intro: [
      'Fabric protection is a treatment applied to clean upholstery and textiles. It helps liquid spills sit on the surface of the fibres for longer instead of soaking straight in, which gives you valuable time to blot them away.',
      'Protection works best on freshly cleaned fabric, which is why we usually recommend combining it with sofa, carpet or mattress cleaning. It does not make fabric stain-proof, but it can make everyday care noticeably easier.',
    ],
    suitableFor: [
      'Freshly cleaned sofas and armchairs',
      'Dining chairs and bar stools',
      'Area rugs and carpets',
      'Mattresses and headboards',
      'Cushions and decorative textiles',
    ],
    process: [
      { title: 'Suitability check', text: 'We confirm the fabric is suitable for treatment and test in a discreet area.' },
      { title: 'Clean surface', text: 'Protection is applied to clean, dry fabric — ideally straight after professional cleaning.' },
      { title: 'Even application', text: 'The treatment is applied evenly across the surface, paying attention to arms, seats and edges.' },
      { title: 'Curing and aftercare', text: 'We explain how long to avoid heavy use while the treatment settles and how to look after the fabric.' },
    ],
    goodToKnow: [
      'Protection reduces absorption but does not make fabric stain-proof. Spills should still be blotted promptly.',
      'How long the protection remains effective depends on use, cleaning and wear, so we do not promise a fixed lifespan.',
      'Regular vacuuming and prompt spill care help the treatment perform at its best.',
    ],
    faqs: [
      { question: 'Can fabric protection be applied after cleaning?', answer: 'Yes — and that is the recommended order. Protection should be applied to clean, dry fabric, so we usually apply it as the final step of a sofa, rug or mattress cleaning appointment.' },
      { question: 'Does fabric protection make my sofa stain-proof?', answer: 'No treatment can make fabric completely stain-proof. Protection helps liquids bead on the surface for longer so you have more time to blot them, which makes everyday spills easier to manage.' },
      { question: 'Is fabric protection suitable for every fabric?', answer: 'Most common upholstery fabrics can be treated, but we always check suitability and test in a discreet area first. If a fabric is not suitable, we will tell you.' },
    ],
    image: { src: '/images/fabric-detail.jpg', alt: 'Water droplet beading on the surface of navy upholstery fabric' },
    relatedGuides: ['cleaning-vs-fabric-protection', 'how-to-maintain-fabric-sofas'],
    relatedServices: ['sofa-cleaning', 'nano-coating', 'carpet-cleaning'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-03',
  },
  {
    slug: 'tile-grout-cleaning',
    name: 'Tile & Grout Cleaning',
    phrase: 'tile and grout cleaning',
    metaTitle: 'Tile & Grout Cleaning Dubai, Abu Dhabi & Sharjah | Nano Shield',
    metaDescription:
      'Tile and grout cleaning for kitchens, bathrooms, balconies and floors in Dubai, Abu Dhabi and Sharjah. Restore the look of discoloured grout lines. Request a quote.',
    summary:
      'Detailed cleaning of ceramic and porcelain tiles and the grout lines between them in kitchens, bathrooms, balconies and living areas.',
    intro: [
      'Grout is porous, so it absorbs grease, soap residue and dirt much faster than the tiles around it. Even when the tiles look clean, darkened grout lines can make a whole floor or wall look tired.',
      'Our tile and grout cleaning service focuses on the surface of the tiles and the grout lines, using products and tools suited to the tile type. Afterwards, a protective sealer can be discussed to help grout stay cleaner for longer.',
    ],
    suitableFor: [
      'Ceramic and porcelain floor tiles',
      'Kitchen floors and backsplashes',
      'Bathroom walls, floors and shower areas',
      'Balcony and terrace tiles',
      'Grout lines in high-traffic areas',
    ],
    process: [
      { title: 'Surface assessment', text: 'We identify the tile type and check the condition of the grout.' },
      { title: 'Pre-treatment', text: 'Products suitable for the surface are applied to loosen grease and residue.' },
      { title: 'Agitation', text: 'Grout lines are worked with appropriate brushes to lift embedded dirt.' },
      { title: 'Rinse and extraction', text: 'Residue is removed and the surface is left clean.' },
      { title: 'Protection options', text: 'We can discuss sealing or protective coating options for the cleaned surfaces.' },
    ],
    goodToKnow: [
      'Cracked, missing or permanently stained grout may need repair or re-grouting rather than cleaning.',
      'Natural stone such as marble needs different products from ceramic and porcelain — please mention stone surfaces when requesting a quote.',
      'Sealing is optional and depends on the grout and tile type.',
    ],
    faqs: [
      { question: 'Can you clean kitchen tiles and grout?', answer: 'Yes. Kitchen floors and backsplashes are among the most common areas we clean, because grease and food residue build up in the grout over time. We use products suited to your tile type.' },
      { question: 'Will cleaning make old grout look new?', answer: 'Cleaning often makes a clear difference to discoloured grout, but grout that is damaged or permanently stained may need repair or re-grouting. We will advise after seeing the surface.' },
      { question: 'Do you clean marble?', answer: 'Marble and other natural stone are sensitive to many common cleaning products. Please mention natural stone when you contact us so we can confirm whether it suits our service.' },
    ],
    image: { src: '/images/kitchen-tiles.jpg', alt: 'Clean porcelain kitchen floor tiles with even grout lines' },
    relatedGuides: ['maintaining-kitchen-tile-and-grout'],
    relatedServices: ['floor-cleaning', 'nano-coating'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-03',
  },
  {
    slug: 'floor-cleaning',
    name: 'Kitchen & Floor Cleaning',
    phrase: 'kitchen and floor cleaning',
    metaTitle: 'Kitchen Floor Cleaning Dubai, Abu Dhabi & Sharjah | Nano Shield',
    metaDescription:
      'Deep kitchen floor and hard floor cleaning in Dubai, Abu Dhabi and Sharjah. Grease and residue removal for tiled and hard floors. Get a free quotation today.',
    summary:
      'Deep cleaning for kitchen floors and other hard floors where grease, sticky residue and dirt build up beyond what daily mopping can remove.',
    intro: [
      'Kitchen floors take more punishment than almost any other surface in the home. Cooking grease settles on the floor, mops spread a thin film of residue, and foot traffic presses it into textured tiles and grout.',
      'Our floor cleaning service goes beyond routine mopping, using surface-appropriate products and equipment to break down that build-up. We clean kitchen floors as well as other hard floors in living areas, corridors and utility rooms.',
    ],
    suitableFor: [
      'Kitchen floors with grease build-up',
      'Porcelain and ceramic tiled floors',
      'Utility rooms and laundry areas',
      'Corridors and entrance areas',
      'Hard floors before move-in or after move-out',
    ],
    process: [
      { title: 'Floor assessment', text: 'We check the floor material, finish and problem areas.' },
      { title: 'Preparation', text: 'Loose debris is removed and edges and corners are attended to.' },
      { title: 'Degreasing', text: 'Grease and residue are broken down with products suited to the floor.' },
      { title: 'Machine or manual scrub', text: 'The floor is scrubbed with appropriate equipment for its texture.' },
      { title: 'Residue removal', text: 'Dirty solution is removed so the floor is left clean rather than sticky.' },
    ],
    goodToKnow: [
      'Wooden, vinyl and natural stone floors need specific care — please tell us your floor type when requesting a quote.',
      'Worn finishes, scratches and chips cannot be repaired by cleaning.',
      'A protective coating may be suitable for some hard surfaces; ask us about nano coating options.',
    ],
    faqs: [
      { question: 'Can you clean greasy kitchen floors?', answer: 'Yes. Kitchen floor cleaning focuses on breaking down grease and residue that ordinary mopping leaves behind, using products suited to your floor type.' },
      { question: 'Do you clean floors in Abu Dhabi?', answer: 'Yes, floor cleaning is available in Abu Dhabi as well as in Dubai and Sharjah. Tell us the approximate floor area and type when requesting your quote.' },
      { question: 'Do I need to move furniture before the floor cleaning?', answer: 'Small items should be moved where possible. Let us know about heavy furniture in advance so we can plan around it.' },
    ],
    image: { src: '/images/floor-cleaning.jpg', alt: 'Bright open-plan villa kitchen and dining area with a clean light grey porcelain floor' },
    relatedGuides: ['maintaining-kitchen-tile-and-grout'],
    relatedServices: ['tile-grout-cleaning', 'nano-coating', 'carpet-cleaning'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-03',
  },
  {
    slug: 'nano-coating',
    name: 'Nano Coating & Surface Protection',
    phrase: 'nano coating',
    metaTitle: 'Nano Coating & Surface Protection Dubai | Nano Shield UAE',
    metaDescription:
      'Nano coating and protective treatments for suitable fabrics, tiles and hard surfaces in Dubai, Abu Dhabi and Sharjah. Applied after cleaning. Request a free quote.',
    summary:
      'Protective nano coatings for suitable fabrics and hard surfaces, applied after cleaning to help surfaces resist liquids and make routine cleaning easier.',
    intro: [
      'Nano coatings are thin protective treatments that bond to a surface and reduce how readily it absorbs liquids. On suitable fabrics and hard surfaces, this helps spills and everyday grime stay on top so they can be wiped or blotted away more easily.',
      'Because coatings work best on a properly cleaned surface, we apply them as the final stage after cleaning. We first confirm which surfaces are suitable and explain what the coating can and cannot do.',
    ],
    suitableFor: [
      'Suitable upholstery and textiles',
      'Ceramic and porcelain tiles and grout',
      'Kitchen and bathroom surfaces',
      'Balcony and outdoor seating fabrics',
      'Commercial seating and reception areas',
    ],
    process: [
      { title: 'Surface consultation', text: 'We identify each surface and confirm whether a coating is appropriate.' },
      { title: 'Cleaning first', text: 'Surfaces are cleaned and allowed to dry so the coating can bond properly.' },
      { title: 'Application', text: 'The coating is applied evenly according to the product requirements.' },
      { title: 'Curing guidance', text: 'We explain how long to avoid heavy use and how to clean the surface afterwards.' },
    ],
    goodToKnow: [
      'A coating is a protective layer, not a substitute for cleaning. Surfaces still need regular care.',
      'Performance and durability depend on the surface, how it is used and how it is cleaned, so we do not quote a guaranteed lifespan.',
      'Not every surface is suitable. We will always confirm before applying.',
    ],
    faqs: [
      { question: 'What is the difference between cleaning and a protective coating?', answer: 'Cleaning removes dirt, stains and residue that are already on a surface. A protective coating is applied afterwards to help the clean surface resist future spills and soiling. One restores, the other helps maintain.' },
      { question: 'Which surfaces can be nano coated?', answer: 'Suitable upholstery, textiles, tiles, grout and some hard surfaces can be coated. Every surface is checked first, and we will tell you if a coating is not appropriate.' },
      { question: 'How long does a nano coating last?', answer: 'Durability depends on the surface, the level of use and the cleaning routine, so we do not promise a fixed period. We will explain what to expect for your specific surfaces.' },
    ],
    image: { src: '/images/nano-coating-surface.jpg', alt: 'Water droplets beading on a protected porcelain tile surface beside a grout line' },
    relatedGuides: ['cleaning-vs-fabric-protection', 'maintaining-kitchen-tile-and-grout'],
    relatedServices: ['fabric-protection', 'tile-grout-cleaning', 'sofa-cleaning'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-03',
  },
  {
    slug: 'curtain-cleaning',
    name: 'Curtain & Fabric Cleaning',
    phrase: 'curtain and fabric cleaning',
    metaTitle: 'Curtain Cleaning Dubai, Abu Dhabi & Sharjah | Nano Shield',
    metaDescription:
      'On-site curtain, drape and soft-furnishing fabric cleaning in Dubai, Abu Dhabi and Sharjah, matched to each fabric. Request a free quotation on WhatsApp.',
    summary:
      'Care for curtains, drapes, sheers and other soft furnishings, using an approach chosen for the fabric, lining and how the curtains are hung.',
    intro: [
      'Curtains quietly filter the dust that comes in through windows and balcony doors. Over time that dust settles into the folds, the hems turn grey and sunlit sections can look dull compared with the rest of the fabric.',
      'Because curtains vary so much — from fine sheers to heavy lined blackout drapes — we start by checking the fabric, the lining and the care label where available. We then recommend whether on-site cleaning is suitable and explain what you can expect.',
    ],
    suitableFor: [
      'Sheer and voile curtains',
      'Lined and blackout drapes',
      'Linen, cotton and polyester curtains',
      'Roman blinds and fabric pelmets',
      'Cushion covers and fabric throws',
      'Upholstered wall panels and soft furnishings',
    ],
    process: [
      { title: 'Fabric and lining check', text: 'We check the fabric, lining, care label and any sun-weakened areas before choosing a method.' },
      { title: 'Dust removal', text: 'Loose dust is removed from the folds, pleats and hems.' },
      { title: 'Spot pre-treatment', text: 'Marks and grey hem lines are pre-treated with products suited to the fabric.' },
      { title: 'Cleaning', text: 'The fabric is cleaned with a method appropriate to the material, with moisture carefully controlled.' },
      { title: 'Finishing advice', text: 'We advise on drying, re-hanging and ongoing care.' },
    ],
    goodToKnow: [
      'Sun-damaged or very old fabrics can be fragile. We will tell you if a fabric is not suitable for on-site cleaning.',
      'Some fabrics are labelled dry-clean only. We respect care labels and will recommend the safest option.',
      'Fabric protection can be applied to suitable soft furnishings after cleaning.',
    ],
    faqs: [
      { question: 'Can you clean curtains without taking them down?', answer: 'Many curtains can be cleaned while hanging, depending on the fabric, lining and fixings. We confirm the right approach after checking them.' },
      { question: 'Do you clean sheer curtains?', answer: 'Yes. Sheers and voiles are delicate, so we check the fabric first and use a gentle approach suited to the material.' },
      { question: 'Will cleaning remove sun fading?', answer: 'No. Cleaning removes dust and soiling, but fading caused by sunlight is a permanent change in the fabric and cannot be reversed by cleaning.' },
    ],
    image: { src: '/images/curtains.jpg', alt: 'Floor-length ivory sheer curtains and champagne drapes in a bright villa living room' },
    relatedGuides: ['cleaning-vs-fabric-protection', 'how-to-maintain-fabric-sofas'],
    relatedServices: ['sofa-cleaning', 'fabric-protection', 'dining-chair-cleaning'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-04',
  },
  {
    slug: 'dining-chair-cleaning',
    name: 'Dining Chair Cleaning',
    phrase: 'dining chair cleaning',
    metaTitle: 'Dining Chair Upholstery Cleaning UAE | Nano Shield',
    metaDescription:
      'Upholstered dining chair cleaning for food, drink and everyday marks in Dubai, Abu Dhabi and Sharjah, with optional fabric protection. Free quotation.',
    summary:
      'Focused cleaning for upholstered dining chairs, where food, drinks and daily use leave marks on seats, backs and edges.',
    intro: [
      'Dining chairs take more spills than almost any other furniture in the home. Food, sauces, coffee and hands all leave their mark on seat pads, the top of the backrest and the front edge of the seat.',
      'We clean each chair according to its fabric and construction, paying particular attention to the areas that get touched most. For busy households, optional fabric protection afterwards helps make future spills easier to deal with.',
    ],
    suitableFor: [
      'Upholstered dining chairs and benches',
      'Fabric seat pads and drop-in seats',
      'Velvet, linen and textured weave chairs',
      'Restaurant and café seating',
      'Bar stools with fabric seats',
    ],
    process: [
      { title: 'Chair inspection', text: 'We check the fabric, the frame finish and the marks on each chair.' },
      { title: 'Dry soil removal', text: 'Crumbs and dust are removed from seams, piping and buttons.' },
      { title: 'Targeted pre-treatment', text: 'Food and drink marks are pre-treated with products suited to the fabric.' },
      { title: 'Cleaning', text: 'Each chair is cleaned with care taken around wooden or metal frames.' },
      { title: 'Optional protection', text: 'Fabric protection can be applied to suitable fabrics once they are clean.' },
    ],
    goodToKnow: [
      'Oil-based food stains and old set-in marks may lighten rather than disappear completely. We will tell you what to expect.',
      'Let us know how many chairs you have and the fabric type so we can prepare an accurate quotation.',
      'Fabric protection is especially useful for dining chairs in homes with children.',
    ],
    faqs: [
      { question: 'How do I get a quote for dining chairs?', answer: 'Send us the number of chairs, the fabric type if you know it, and a photo on WhatsApp or through the quotation form.' },
      { question: 'Can you clean light-coloured dining chairs?', answer: 'Yes. Light fabrics show marks quickly, so cleaning followed by optional fabric protection is a popular combination.' },
      { question: 'Do you clean restaurant seating?', answer: 'Yes, we can clean commercial dining seating. Share the number of seats and your preferred timing so we can plan the visit.' },
    ],
    image: { src: '/images/dining-chairs.jpg', alt: 'Six light taupe upholstered dining chairs around a walnut table in an elegant villa dining room' },
    relatedGuides: ['how-to-maintain-fabric-sofas', 'cleaning-vs-fabric-protection'],
    relatedServices: ['sofa-cleaning', 'fabric-protection', 'curtain-cleaning'],
    areas: ALL_AREAS,
    updatedAt: '2026-12-04',
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

/** Options for the quotation form (value = slug). */
export const SERVICE_OPTIONS = SERVICES.map((s) => ({ value: s.slug, label: s.name }));
