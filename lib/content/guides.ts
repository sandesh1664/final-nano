/**
 * Helpful, original care guides. Each article links to relevant services.
 * Keep this list small and high quality — no thin, auto-generated pages.
 */
export type GuideSection = { heading: string; paragraphs: string[]; list?: string[] };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  image: { src: string; alt: string };
  publishedAt: string;
  updatedAt: string;
  sections: GuideSection[];
  relatedServices: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-maintain-fabric-sofas',
    title: 'How to Maintain Fabric Sofas in a UAE Home',
    metaTitle: 'How to Maintain Fabric Sofas: A Practical UAE Guide | Nano Shield',
    metaDescription:
      'Simple weekly, monthly and yearly habits that keep fabric sofas looking fresh in UAE homes, plus what to do when spills happen and when to call a professional.',
    excerpt: 'Weekly habits, spill first-aid and the signs that your sofa is ready for a professional clean.',
    image: { src: '/images/hero-luxury-living-room.jpg', alt: 'Navy fabric sofa in a sunlit living room' },
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    sections: [
      {
        heading: 'Start with the care label',
        paragraphs: [
          'Most sofas have a care code on a label under the seat cushions. It tells you which cleaning methods the manufacturer considers safe. Common codes include W (water-based cleaners), S (solvent-based cleaners only), W/S (either) and X (vacuum only). Checking this before you try any home cleaning can prevent water rings, colour loss and shrinkage.',
          'If the label is missing, treat the fabric cautiously: test anything in a hidden spot first and avoid soaking the fabric.',
        ],
      },
      {
        heading: 'Weekly habits that make a difference',
        paragraphs: [
          'In the UAE, fine dust reaches indoor furniture even when windows stay closed. Dust is abrasive, and when it sits in the weave it slowly wears fibres and dulls the colour.',
        ],
        list: [
          'Vacuum the seats, back, arms and crevices with an upholstery attachment.',
          'Plump and rotate loose cushions so they wear evenly.',
          'Brush pet hair off with a rubber brush or lint roller.',
          'Keep the sofa out of strong direct sunlight, which can fade fabric over time.',
        ],
      },
      {
        heading: 'What to do when a spill happens',
        paragraphs: [
          'Speed matters more than the product you use. The longer a liquid sits, the deeper it travels into the fabric and cushion foam.',
        ],
        list: [
          'Blot — never rub — with a clean white cloth or paper towel, working from the outside of the spill inwards.',
          'Lift solids away with a spoon or blunt knife rather than pressing them in.',
          'If the care code allows water, dampen a cloth lightly and keep blotting. Avoid pouring water onto the fabric.',
          'Do not use bleach, strong household degreasers or coloured cloths, which can cause permanent marks.',
        ],
      },
      {
        heading: 'Signs it is time for a professional clean',
        paragraphs: [
          'Even with good habits, a sofa eventually needs a deeper clean. Look out for darker armrests and headrest areas, a flat or greasy feel to the fabric, lingering odours, or stains that keep returning after home treatment.',
          'A professional upholstery clean removes the embedded soil that vacuuming cannot reach and uses methods suited to your specific fabric. After cleaning, many owners choose fabric protection so future spills are easier to blot away.',
        ],
      },
    ],
    relatedServices: ['sofa-cleaning', 'fabric-protection'],
  },
  {
    slug: 'why-regular-mattress-cleaning-matters',
    title: 'Why Regular Mattress Cleaning Matters',
    metaTitle: 'Why Regular Mattress Cleaning Matters | Nano Shield UAE',
    metaDescription:
      'Why mattresses need more than fresh sheets, simple ways to keep yours cleaner between professional cleans, and what a mattress cleaning service involves.',
    excerpt: 'What builds up inside a mattress, how to slow it down and when a professional clean is worthwhile.',
    image: { src: '/images/bedroom-mattress.jpg', alt: 'Freshly made bed in a bright, clean bedroom' },
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    sections: [
      {
        heading: 'What collects in a mattress',
        paragraphs: [
          'Sheets are washed regularly, but the mattress underneath is not. Every night it absorbs a little perspiration and collects skin flakes and household dust. Over months and years this build-up can lead to yellowing, odours and a less fresh sleeping environment.',
          'In air-conditioned bedrooms where windows rarely open, mattresses also have fewer opportunities to air out naturally.',
        ],
      },
      {
        heading: 'Simple habits between cleans',
        paragraphs: ['A few easy routines help keep a mattress in better condition:'],
        list: [
          'Use a washable, breathable mattress protector and wash it regularly.',
          'Strip the bed and let the mattress air for a while when you change the sheets.',
          'Vacuum the mattress surface and seams every few months with an upholstery attachment.',
          'Rotate the mattress (and flip it, if the manufacturer allows) to spread wear.',
          'Deal with spills immediately by blotting with a dry cloth and allowing the area to dry completely.',
        ],
      },
      {
        heading: 'What a professional mattress clean involves',
        paragraphs: [
          'A professional clean starts with thorough vacuuming of the surface and seams, followed by pre-treatment of visible marks and surface cleaning with controlled moisture. Keeping moisture low matters: a soaked mattress takes a long time to dry and can develop odours.',
          'Older or set-in stains may lighten rather than disappear completely, so it is worth asking for a realistic assessment before the clean.',
        ],
      },
      {
        heading: 'When to book',
        paragraphs: [
          'Good times to book include before welcoming guests, between holiday-home bookings, when moving into a new home, after illness in the household, or simply when the mattress has started to look or smell less fresh.',
        ],
      },
    ],
    relatedServices: ['mattress-cleaning', 'fabric-protection'],
  },
  {
    slug: 'how-to-care-for-carpets',
    title: 'How to Care for Carpets and Rugs in a Dusty Climate',
    metaTitle: 'How to Care for Carpets & Rugs in the UAE | Nano Shield',
    metaDescription:
      'Practical carpet and rug care for UAE homes: vacuuming technique, dealing with sand, spot cleaning, rotation and when to book a professional carpet clean.',
    excerpt: 'Keep sand and grit from wearing out your carpets, and know which spot-cleaning mistakes to avoid.',
    image: { src: '/images/carpet-detail.jpg', alt: 'Close-up of a clean patterned wool rug' },
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    sections: [
      {
        heading: 'Sand is your carpet\u2019s biggest enemy',
        paragraphs: [
          'Fine sand settles deep in carpet pile where it is hard to see. Every footstep grinds it against the fibres, which slowly wears them down and causes the grey, flattened paths you often see in hallways and in front of sofas.',
          'Removing that grit regularly is the single most effective thing you can do to extend the life of a carpet.',
        ],
      },
      {
        heading: 'Vacuum the right way',
        paragraphs: ['A quick pass is not enough to lift embedded sand. For better results:'],
        list: [
          'Vacuum high-traffic areas several times a week and the rest of the carpet weekly.',
          'Make slow, overlapping passes in more than one direction.',
          'Keep the vacuum filter and brush roll clean so suction stays strong.',
          'Use suction only (no beater bar) on delicate, wool or hand-knotted rugs.',
        ],
      },
      {
        heading: 'Spot cleaning without making things worse',
        paragraphs: [
          'Blot spills straight away with a clean white cloth. Rubbing spreads the stain and can distort the pile. Avoid over-wetting: too much water can soak into the backing, leave rings and, on some rugs, cause colours to bleed.',
          'Test any cleaning product in a hidden corner first, and avoid strong household chemicals that can strip colour.',
        ],
      },
      {
        heading: 'Protect and rotate',
        paragraphs: [
          'Use door mats at entrances to catch sand before it reaches the carpet. Rotate area rugs periodically so sunlight and footfall are spread evenly, and use furniture cups to reduce dents.',
        ],
      },
      {
        heading: 'When to call a professional',
        paragraphs: [
          'If traffic lanes stay dull after vacuuming, odours linger, or stains keep reappearing, it is time for a deeper clean. Professional carpet cleaning is matched to the fibre and removes soil that household vacuums leave behind. Applying fabric protection afterwards can help with future spills.',
        ],
      },
    ],
    relatedServices: ['carpet-cleaning', 'fabric-protection'],
  },
  {
    slug: 'cleaning-vs-fabric-protection',
    title: 'Cleaning vs Fabric Protection: What Is the Difference?',
    metaTitle: 'Cleaning vs Fabric Protection: Key Differences | Nano Shield',
    metaDescription:
      'Understand the difference between professional cleaning, fabric protection and nano coating, what each can realistically achieve, and how they work together.',
    excerpt: 'Cleaning restores, protection helps maintain. Here is how the two work together — and their limits.',
    image: { src: '/images/fabric-detail.jpg', alt: 'Water droplet resting on protected navy fabric' },
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    sections: [
      {
        heading: 'Cleaning removes what is already there',
        paragraphs: [
          'Professional cleaning is about removing soil, oils, stains and residue that have already built up on a surface. For upholstery and carpets, that means lifting dust and grime from deep in the fibres. For tiles and floors, it means breaking down grease and dirt in the surface and grout.',
          'Cleaning improves the appearance and hygiene of a surface today, but it does not change how the surface behaves when the next spill happens.',
        ],
      },
      {
        heading: 'Protection helps with what happens next',
        paragraphs: [
          'Fabric protection and nano coatings are treatments applied after cleaning. On suitable materials they reduce how quickly liquids are absorbed, so spills tend to bead on the surface for longer. That extra time makes it easier to blot a spill away before it becomes a stain.',
        ],
        list: [
          'Protection is applied to clean, dry surfaces — never over dirt.',
          'It reduces absorption; it does not make anything stain-proof.',
          'How long it remains effective depends on use, cleaning and wear.',
        ],
      },
      {
        heading: 'Why they work best together',
        paragraphs: [
          'Applying protection to a dirty surface would seal in soil and give poor results, while cleaning without protection leaves fabric just as absorbent as before. Combining the two — cleaning first, then protecting — gives a fresh starting point and makes day-to-day care easier.',
        ],
      },
      {
        heading: 'Is protection right for you?',
        paragraphs: [
          'Protection is especially worth considering for light-coloured fabrics, dining chairs, households with children or pets, and furniture used for regular entertaining. If your furniture is rarely used, cleaning alone may be enough. We are happy to talk through the options honestly before you decide.',
        ],
      },
    ],
    relatedServices: ['fabric-protection', 'nano-coating', 'sofa-cleaning'],
  },
  {
    slug: 'maintaining-kitchen-tile-and-grout',
    title: 'Maintaining Kitchen Tile and Grout',
    metaTitle: 'How to Maintain Kitchen Tile & Grout | Nano Shield UAE',
    metaDescription:
      'Keep kitchen tiles and grout lines cleaner for longer: daily habits, safe cleaning products, mistakes to avoid and when to consider deep cleaning or sealing.',
    excerpt: 'Why grout darkens so quickly, the cleaning habits that help and the products to avoid.',
    image: { src: '/images/kitchen-tiles.jpg', alt: 'Clean porcelain kitchen floor tiles and grout' },
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    sections: [
      {
        heading: 'Why grout gets dirty so quickly',
        paragraphs: [
          'Most grout is cement-based and porous. While glazed tiles shed dirt easily, grout absorbs cooking grease, mop water and food residue. Every time a floor is mopped with dirty water, a little more residue is carried into the grout lines, which gradually darken.',
        ],
      },
      {
        heading: 'Everyday habits',
        paragraphs: ['Small routines prevent the heaviest build-up:'],
        list: [
          'Sweep or vacuum before mopping so grit is not dragged into grout lines.',
          'Use clean water and change it often while mopping.',
          'Use a pH-neutral floor cleaner in the dose recommended on the label — more product often leaves more sticky residue.',
          'Wipe up grease and sauce splashes on backsplashes and floors as soon as possible.',
        ],
      },
      {
        heading: 'Products and methods to avoid',
        paragraphs: [
          'Harsh acids and undiluted bleach can damage grout and some tile finishes over time, and acidic products must never be used on marble or other natural stone. Abrasive pads can scratch glossy tiles. When in doubt, test in a small hidden area first.',
        ],
      },
      {
        heading: 'Deep cleaning and sealing',
        paragraphs: [
          'When grout stays dark even after regular cleaning, a professional tile and grout clean can lift embedded grease and dirt using tools and products matched to the surface. After cleaning, a suitable sealer or protective coating can help reduce absorption so grout stays cleaner for longer.',
          'Cracked, crumbling or missing grout is a repair issue rather than a cleaning issue and may need re-grouting.',
        ],
      },
    ],
    relatedServices: ['tile-grout-cleaning', 'floor-cleaning', 'nano-coating'],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
