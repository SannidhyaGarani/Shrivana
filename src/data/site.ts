export interface ProductCategory {
  id: string;
  number: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  alt: string;
  specs: string[];
  materials: string[];
  applications: string[];
  dimensions: string[];
  leadTime: string;
  moq: string;
  printOptions: string[];
  isPlaceholderImage?: boolean;
}

export interface IndustryItem {
  id: string;
  number: string;
  slug: string;
  name: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  solutions: string[];
  isPlaceholderImage?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  materialLabel: string;
  image: string;
  alt: string;
  isPlaceholderImage?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  /** TODO: replace with verified customer testimonial and written approval */
  isPlaceholder: boolean;
}

export interface ImpactStat {
  id: string;
  value: number | null;
  suffix: string;
  displayValue: string;
  label: string;
  detail: string;
  /** TODO: replace with verified audited environmental metrics */
  isPlaceholder: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE = {
  brand: {
    name: 'SHRIVANA ECO PACKAGING',
    shortName: 'SHRIVANA',
    tagline: 'Sustainable Packaging Solutions',
    heroEyebrow: 'Pack Today. Protect Tomorrow.',
    heroHeadlineLead: 'Sustainable Packaging',
    heroHeadlineAccent: 'for a Greener Future',
    heroDescription:
      'Innovative, eco-friendly and biodegradable packaging solutions crafted for modern brands committed to a cleaner planet.',
    signOffScript: 'Go Green, Go Sustainable',
    copyrightYear: 2026,
    email: 'hello@shrivanaeco.com', // TODO: replace with verified business email
    phone: '+91 98000 00000', // TODO: replace with verified business phone
    address: 'Industrial Design Park, Phase II, Pune, Maharashtra, India', // TODO: replace with verified address
    hours: 'Mon – Sat, 09:30 – 18:30 IST', // TODO: replace with verified hours
    socials: [
      { label: 'Facebook', href: '#facebook', id: 'facebook' }, // TODO: replace with live URL
      { label: 'Instagram', href: '#instagram', id: 'instagram' }, // TODO: replace with live URL
      { label: 'LinkedIn', href: '#linkedin', id: 'linkedin' }, // TODO: replace with live URL
      { label: 'YouTube', href: '#youtube', id: 'youtube' }, // TODO: replace with live URL
    ],
  },

  /** TODO: replace with live quote API endpoint (e.g. Formspree, Resend, or custom backend) */
  quoteApiEndpoint: '',

  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Products', to: '/products', hasMegaMenu: true },
    { label: 'Sustainability', to: '/sustainability' },
    { label: 'Industries', to: '/industries' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Contact', to: '/contact' },
  ],

  trustBadges: [
    {
      id: 'eco',
      label: 'Eco-Friendly & Biodegradable',
      icon: 'leaf',
    },
    {
      id: 'recyclable',
      label: '100% Recyclable Packaging', // TODO: replace with verified recyclability scope per SKU
      icon: 'recycle',
    },
    {
      id: 'quality',
      label: 'Premium Quality & Safety',
      icon: 'shield',
    },
    {
      id: 'partner',
      label: 'Your Trusted Packaging Partner',
      icon: 'handshake',
    },
  ],

  products: [
    {
      id: 'bottles',
      number: '01',
      slug: 'eco-bottles-containers',
      name: 'Eco Bottles & Water Bottles',
      shortName: 'Eco Bottles',
      tagline: 'Hybrid eco water bottles blending plant fiber with recyclable plastic.',
      description:
        'Our signature eco-friendly water bottles combine durable, food-grade recyclable plastic with natural plant-fiber composite materials to lower virgin plastic reliance without sacrificing strength or leak-proof safety.',
      longDescription:
        'Crafted specifically for hydration brands, hospitality, events, and everyday carry, Shrivana Eco Water Bottles are manufactured using a hybrid material blend — pairing food-grade recyclable polymer structure with natural plant-based eco-friendly fiber fillers. The result is a tactile matte speckled finish, dependable drop resistance, and leak-proof screw closures that help brands cut virgin fossil plastic per bottle. Confirm exact bio-blend percentage and local recycling/disposal guidance per SKU prior to commercial launch.',
      image: '/images/p-bottles.webp',
      alt: 'Two speckled cream hybrid eco-friendly Shrivana water bottles with matte forest-green screw caps on ivory travertine stone beside a fresh leaf',
      specs: ['Hybrid Bio-Blend', 'Food-Grade Safe', 'Leak-Proof Cap'], // TODO: verify exact blend % and food-grade certs per SKU
      materials: [
        'Eco-Friendly Plant Fiber Composite', // TODO: specify exact natural fiber (e.g. wheat straw / rice husk / bagasse / cellulose)
        'Recyclable Food-Grade Polymer Mix', // TODO: specify exact resin type & % ratio
        'Leak-Proof Matte Screw Closure',
      ],
      applications: ['Drinking Water Brands', 'Hotels & Hospitality', 'Corporate Gifting', 'Skincare & Wellness'],
      dimensions: ['250 ml compact', '500 ml daily bottle', '750 ml active', '1 L carafe'], // TODO: confirm exact SKU sizes
      leadTime: '3–4 weeks from approved artwork', // TODO: replace with verified lead time
      moq: '2,500 units per SKU', // TODO: replace with verified MOQ
      printOptions: ['Direct brand logo print', 'Debossed shoulder mark', 'Custom bio-tone tint'],
    },
    {
      id: 'pouches',
      number: '02',
      slug: 'eco-pouches-bags',
      name: 'Eco Pouches & Bags',
      shortName: 'Eco Pouches',
      tagline: 'Unbleached kraft stand-up pouches engineered for freshness.',
      description:
        'High-barrier unbleached kraft stand-up zipper pouches and flat-bottom bags crafted to preserve aroma and crunch without plastic clutter.',
      longDescription:
        'Built for coffee roasters, specialty teas, dry snacks, pet nutrition, and botanical powders, our unbleached kraft pouches combine natural paper tactility with tear notches, resealable zippers, and optional matte oxygen-barrier layers. Crisp flexographic printing renders your brand mark cleanly across natural fibers.',
      image: '/images/p-pouches.webp',
      alt: 'Tall unbleached kraft stand-up zipper pouch displaying the Shrivana Eco Packaging circular logo flanked by botanical leaves',
      specs: ['Unbleached Kraft', 'Resealable Zip', 'High Barrier'],
      materials: ['FSC-sourced Kraft Paper', 'Plant-derived Liner', 'Kraft Carry Cord'],
      applications: ['Coffee & Tea', 'Dry Snacks', 'Spices & Grains', 'Boutique Retail'],
      dimensions: ['100 g flat pouch', '250 g stand-up', '500 g gusseted', '1 kg block bottom'],
      leadTime: '2–3 weeks from approved dieline', // TODO: replace with verified lead time
      moq: '5,000 units per SKU', // TODO: replace with verified MOQ
      printOptions: ['Water-based flexo', 'Matte botanical spot finish', 'Custom window die-cut'],
    },
    {
      id: 'boxes',
      number: '03',
      slug: 'eco-boxes-cartons',
      name: 'Eco Boxes & Cartons',
      shortName: 'Eco Boxes',
      tagline: 'Architectural corrugated mailers and rigid folding cartons.',
      description:
        'Precision-cut unbleached corrugated shipping boxes and gift cartons engineered for unforgettable unboxing with minimal material waste.',
      longDescription:
        'From e-commerce mailer boxes with tear-strip reveals to rigid presentation cartons with custom molded-pulp inserts, Shrivana cartons protect fragile products across demanding supply chains while elevating every first touchpoint. Flat-packed delivery dramatically reduces warehouse volume and inbound freight emissions.',
      image: '/images/p-boxes.webp',
      alt: 'Three-quarter studio view of a natural kraft corrugated mailer box printed with the Shrivana logo beside a green foliage twig',
      specs: ['E & B Flute', 'Custom Dieline', 'Plastic-Free Tape'],
      materials: ['Recycled Corrugated Kraft', 'Unbleached Folding Board', 'Water-activated Tape'],
      applications: ['E-commerce Fulfillment', 'Pharmaceuticals', 'Gift Sets', 'Electronics'],
      dimensions: ['S mailer (200×150×60 mm)', 'M mailer (300×220×90 mm)', 'Custom rigid sizes'],
      leadTime: '2–3 weeks from approved CAD sample', // TODO: replace with verified lead time
      moq: '1,000 units per size', // TODO: replace with verified MOQ
      printOptions: ['Inside-and-outside print', 'Foil-free blind deboss', 'Soy ink 2–4 color'],
    },
    {
      id: 'food',
      number: '04',
      slug: 'eco-food-packaging',
      name: 'Eco Food Packaging',
      shortName: 'Food Packaging',
      tagline: 'Sugarcane bagasse bowls and grease-resistant kraft cartons.',
      description:
        'Breathable molded bagasse bowls, clamshells, and folding takeout boxes crafted from agricultural byproducts for hot and cold menus.',
      longDescription:
        'Designed for culinary kitchens, cafés, meal-prep brands, and artisanal caterers, our food-service line keeps vibrant dishes crisp and well-presented from pass to doorstep. Made from reclaimed sugarcane fiber and unbleached kraft board without added PFAS coatings.',
      image: '/images/p-food.webp',
      alt: 'Natural molded sugarcane bagasse takeaway bowls paired with unbleached kraft folding food boxes and fresh herbs',
      specs: ['Bagasse Fiber', 'Hot & Cold Safe', 'No Added PFAS'], // TODO: verify food-contact certs per SKU
      materials: ['Sugarcane Bagasse', 'Unbleached Kraft Board', 'Compostable Fiber Lid'],
      applications: ['Restaurants & Cafés', 'Cloud Kitchens', 'Catering', 'Dry Goods'],
      dimensions: ['500 ml round bowl', '750 ml deep bowl', '1000 ml hinged box', 'Clamshell tray'],
      leadTime: '1–2 weeks stock / 3 weeks custom', // TODO: replace with verified lead time
      moq: '2,000 units per SKU', // TODO: replace with verified MOQ
      printOptions: ['Custom belly band', 'Lid emboss', 'Direct food-safe ink stamp'],
    },
    {
      id: 'cups',
      number: '05',
      slug: 'eco-cups-lids',
      name: 'Eco Cups & Lids',
      shortName: 'Cups & Lids',
      tagline: 'Double-wall forest-green and kraft cups with fiber lids.',
      description:
        'Insulated matte forest-green and unbleached kraft paper beverage cups paired with snug-fitting compostable lids for everyday rituals.',
      longDescription:
        'Replace conventional lined takeaway cups with thoughtful vessels that feel solid in the hand and look refined across specialty cafés, hospitality lounges, and corporate campuses. Available in single-wall, ripple-wall, and double-wall formats across hot and cold beverage sizes.',
      image: '/images/p-cups.webp',
      alt: 'Matte deep forest-green and unbleached kraft eco paper coffee cups with compostable lids arranged on ivory stone',
      specs: ['Double-Wall', '8–16 oz Range', 'Fiber Lids'],
      materials: ['FSC Paperboard', 'Plant-based Aqueous Coating', 'Molded Fiber Lid'], // TODO: verify coating cert per SKU
      applications: ['Specialty Coffee', 'Hospitality', 'Events & Summits', 'Tea Bars'],
      dimensions: ['8 oz / 240 ml', '12 oz / 350 ml', '16 oz / 470 ml'],
      leadTime: '2–3 weeks from proof approval', // TODO: replace with verified lead time
      moq: '5,000 units per size', // TODO: replace with verified MOQ
      printOptions: ['Full wrap soy ink', 'Embossed sleeve', 'Deep-forest matte finish'],
      isPlaceholderImage: true,
    },
  ] as ProductCategory[],

  about: {
    eyebrow: 'About Shrivana',
    headline: 'Packaging with a Purpose',
    scrollRevealText:
      'At Shrivana Eco Packaging, we believe thoughtful vessels should protect both the product inside and the ecosystems beyond. From reclaimed agricultural fibers to unbleached kraft architectures, every line is crafted to reduce environmental impact while delivering tactile luxury, durability, and quiet confidence.',
    pullQuote: 'A Greener Tomorrow, with Shrivana.',
    ctaLabel: 'Know More About Us',
    image: '/images/about-hands.webp',
    alt: 'Two cupped hands gently holding a young vibrant green sapling rooted in dark moist soil against soft forest bokeh',
  },

  processSteps: [
    {
      number: '01',
      title: 'Source',
      subtitle: 'Agricultural & Forest Fibers',
      description:
        'We begin with rapidly renewable sugarcane bagasse, responsibly managed unbleached kraft pulp, and clean post-consumer paper fibers — diverting residue before it becomes waste.',
      materialLabel: 'Sugarcane Bagasse Fiber',
      image: '/images/material-bagasse.webp',
      alt: 'Macro texture of raw golden-ivory dried sugarcane bagasse natural fibers',
      isPlaceholderImage: true,
    },
    {
      number: '02',
      title: 'Shape',
      subtitle: 'Precision Molding & Die-Cutting',
      description:
        'Custom steel molds and crisp structural CAD dielines press raw slurry and corrugated sheets into high-tolerance bottles, bowls, protective inserts, and folding cartons.',
      materialLabel: 'Wet-Pressed Molded Pulp',
      image: '/images/material-pulp.webp',
      alt: 'Extreme macro view of wet-pressed recycled molded paper pulp with natural speckles and organic dimples',
    },
    {
      number: '03',
      title: 'Print',
      subtitle: 'Botanical Inks & Blind Deboss',
      description:
        'Water-based and soy-derived pigments, crisp debossing, and matte unbleached finishes showcase your brand mark with zero petroleum lamination or glossy plastic film.',
      materialLabel: 'Layered Unbleached Kraft',
      image: '/images/material-kraft.webp',
      alt: 'Extreme macro layers of torn deckled unbleached kraft paper sheets showing rich cellulose fiber edges',
    },
    {
      number: '04',
      title: 'Ship',
      subtitle: 'Flat-Packed & Route-Smart',
      description:
        'Nested molds and flat-packed cartons maximize pallet density, lower inbound shipping volume, and arrive ready for fast filling lines across India and export partners.',
      materialLabel: 'Transit-Ready Corrugated',
      image: '/images/industry-ecommerce.webp',
      alt: 'Stacked unbleached kraft shipping mailers sealed with paper tape and honeycomb wrap',
    },
  ] as ProcessStep[],

  impact: {
    eyebrow: 'Our Impact in Numbers',
    headline: 'Our Impact in Numbers',
    subtitle:
      'Illustrative planning benchmarks — replace with audited lifecycle data prior to public environmental reporting.', // TODO: remove disclaimer once audited metrics are supplied
    stats: [
      {
        id: 'recyclable',
        value: 100,
        suffix: '%',
        displayValue: '100%',
        label: 'Recyclable',
        detail: 'Target design standard across core paper & corrugated lines',
        isPlaceholder: true, // TODO: replace with verified data
      },
      {
        id: 'trees',
        value: 1,
        suffix: 'M+',
        displayValue: '1M+',
        label: 'Trees Saved',
        detail: 'Placeholder projection from concept — update with audited figure',
        isPlaceholder: true, // TODO: replace with verified data
      },
      {
        id: 'planet',
        value: null,
        suffix: '',
        displayValue: 'A Cleaner',
        label: 'Planet',
        detail: 'Circular fiber recovery engineered into every format',
        isPlaceholder: true, // TODO: replace with verified data
      },
    ] as ImpactStat[],
    calculator: {
      eyebrow: 'Illustrative Estimate',
      headline: 'Estimate Plastic Replaced',
      minUnits: 5000,
      maxUnits: 500000,
      step: 5000,
      defaultUnits: 50000,
      /**
       * Editable conversion factors — ILLUSTRATIVE ONLY.
       * TODO: replace with SKU-specific LCA measurements verified by an accredited lab.
       */
      gramsPlasticPerUnit: 18,
      co2KgPerKgPlasticAvoided: 2.1,
      disclaimer:
        'Illustrative estimate assuming 18 g single-use plastic avoided per unit and 2.1 kg CO2e/kg factor. Edit factors in src/data/site.ts with verified LCA data.',
    },
  },

  industries: [
    {
      id: 'food',
      number: '01',
      slug: 'food-beverage',
      name: 'Food & Beverage',
      headline: 'Freshness without fossil plastics',
      description:
        'Breathable sugarcane bagasse bowls, kraft takeout boxes, coffee pouches, and compostable beverage cups designed for culinary warmth.',
      image: '/images/industry-food.webp',
      alt: 'Overhead still life of healthy bowls, roasted chickpeas, and dips in molded bagasse bowls and kraft takeout boxes',
      solutions: ['Bagasse Bowls & Trays', 'Kraft Takeaway Cartons', 'Stand-Up Coffee Pouches', 'Double-Wall Cups'],
    },
    {
      id: 'pharma',
      number: '02',
      slug: 'pharmaceuticals',
      name: 'Pharmaceuticals',
      headline: 'Clinical precision meets calm sustainability',
      description:
        'Tamper-evident unbleached cartons, molded fiber capsule trays, and protective apothecary inserts balancing hygiene with lower waste.',
      image: '/images/industry-pharma.webp',
      alt: 'Minimalist botanical pharmaceutical flat-lay with kraft cartons, molded fiber capsule blister tray, and amber dropper bottles',
      solutions: ['Molded Fiber Trays', 'Secondary Cartons', 'Dropper Box Inserts', 'Unbleached Mailers'],
    },
    {
      id: 'ecommerce',
      number: '03',
      slug: 'ecommerce',
      name: 'E-commerce',
      headline: 'Unboxing worthy of your product',
      description:
        'Durable E-flute corrugated mailers, honeycomb paper wraps, and water-activated kraft tape engineered to survive transit plastic-free.',
      image: '/images/industry-ecommerce.webp',
      alt: 'Neatly stacked unbleached kraft corrugated shipping boxes sealed with paper tape alongside honeycomb wrap',
      solutions: ['Custom Mailer Boxes', 'Honeycomb Void Fill', 'Paper Shipping Tape', 'Return-Ready Strips'],
    },
    {
      id: 'cosmetics',
      number: '04',
      slug: 'cosmetics',
      name: 'Cosmetics',
      headline: 'Quiet earthy luxury on every shelf',
      description:
        'Sculpted cream pulp shells, blind-debossed folding cartons, and snug protective cradles echoing the purity of clean botanical formulations.',
      image: '/images/industry-cosmetics.webp',
      alt: 'Clean-beauty skincare still life with molded fiber outer gift box, frosted glass serum dropper, and sage ceramic jar on travertine',
      solutions: ['Molded Pulp Coffrets', 'Botanical Paper Bottles', 'Refill Sleeves', 'Rigid Gift Cartons'],
    },
    {
      id: 'retail',
      number: '05',
      slug: 'others',
      name: 'Others',
      headline: 'Tailored systems for modern retail',
      description:
        'From boutique carry bags with twisted kraft cords to custom rigid gift sets for hospitality, lifestyle goods, and corporate gifting.',
      image: '/images/industry-retail.webp',
      alt: 'Minimalist sustainable retail shelf displaying unbleached kraft paper carry bags and stacked forest-green gift boxes',
      solutions: ['Boutique Carry Bags', 'Hospitality Amenities', 'Rigid Gift Boxes', 'Event Packaging'],
      isPlaceholderImage: true,
    },
  ] as IndustryItem[],

  testimonials: [
    {
      id: 't1',
      quote:
        'Shrivana Eco Packaging has been our trusted partner for sustainable packaging. The finish, consistency, and structural quality are exceptional.',
      author: 'Rahul Mehta',
      role: 'CEO',
      company: 'Green Brands',
      initials: 'RM',
      isPlaceholder: true, // TODO: replace with verified client testimonial
    },
    {
      id: 't2',
      quote:
        'Their eco-friendly solutions genuinely align with our botanical brand values. Customers notice the tactile kraft unboxing immediately.',
      author: 'Priya Sharma',
      role: 'Founder',
      company: 'Nature First',
      initials: 'PS',
      isPlaceholder: true, // TODO: replace with verified client testimonial
    },
    {
      id: 't3',
      quote:
        'Outstanding material quality and dependable delivery timelines. A thoughtful packaging partner built for a cleaner future.',
      author: 'Amit Verma',
      role: 'Director',
      company: 'Eco Life',
      initials: 'AV',
      isPlaceholder: true, // TODO: replace with verified client testimonial
    },
  ] as TestimonialItem[],

  sustainabilityPillars: [
    {
      number: '01',
      title: 'Renewable Inputs',
      body: 'Prioritizing rapidly renewable agricultural residues such as sugarcane bagasse alongside responsibly sourced kraft fibers.',
    },
    {
      number: '02',
      title: 'Mono-Material Thinking',
      body: 'Designing cartons, trays, and mailers so consumers can recycle or compost them cleanly without separating mixed plastic layers.',
    },
    {
      number: '03',
      title: 'Responsible Inks & Adhesives',
      body: 'Water-based inks, soy pigments, starch glues, and water-activated kraft tapes help keep recycling streams uncontaminated.',
    },
    {
      number: '04',
      title: 'Transparent Claims',
      body: 'Every environmental specification should rest on verifiable SKU documentation rather than broad unsubstantiated slogans.', // TODO: attach verified certification PDFs
    },
  ],

  certifications: [
    { label: 'FSC-Sourced Paper Options', status: 'Verify per SKU — TODO' },
    { label: 'Food-Contact Compliance Testing', status: 'Attach lab certificate — TODO' },
    { label: 'Compostability Standards (EN 13432 / ISO 17088)', status: 'Attach test report — TODO' },
    { label: 'ISO 9001 Quality Management', status: 'Attach audit cert — TODO' },
  ],

  faqs: [
    {
      question: 'What are your minimum order quantities (MOQs)?',
      answer:
        'MOQs vary by format: corrugated boxes typically begin around 1,000 units, molded-fiber trays and bottles around 2,500 units, and printed pouches or cups around 5,000 units. Contact us for sample kits or pilot runs.', // TODO: verify MOQs
    },
    {
      question: 'Can every product be customized with our brand logo and dimensions?',
      answer:
        'Yes. All structural dielines, pulp molds, kraft weights, embossing, and soy-based ink print plates can be tailored to your SKU dimensions and brand identity.',
    },
    {
      question: 'Are your packaging materials microwave, freezer, or grease safe?',
      answer:
        'Our sugarcane bagasse food-service line is engineered for both hot and chilled dishes with strong natural moisture resistance. Ask our team for SKU-specific thermal and barrier test sheets.',
    },
    {
      question: 'How long do production and delivery take?',
      answer:
        'Unprinted stock formats typically dispatch within 1–2 weeks. Custom-printed cartons, pouches, and molded-fiber projects generally require 2–4 weeks following dieline and artwork approval.', // TODO: verify lead times
    },
    {
      question: 'Do you provide physical samples before placing a bulk order?',
      answer:
        'Yes — we assemble curated material swatch kits and custom CAD white dummies so your team can test fit, drop protection, and tactile feel prior to full production.',
    },
  ] as FaqItem[],

  waterBottleSpotlight: {
    eyebrow: 'Flagship Innovation',
    headlineLead: 'Hybrid Eco-Friendly',
    headlineAccent: 'Water Bottles',
    description:
      'Engineered with a balanced mix of natural eco-friendly plant-fiber material and durable food-grade recyclable plastic — reducing virgin plastic per bottle while keeping every sip safe, lightweight, and leak-proof.',
    note: 'Exact fiber-to-polymer ratio, BPA-free test reports, and recycling guidance vary by SKU — update verified specs in src/data/site.ts.', // TODO: replace with verified lab data
    pillars: [
      {
        title: 'Plant-Fiber Mix',
        detail: 'Natural eco-friendly filler lends a warm speckled matte finish.',
      },
      {
        title: 'Plastic Durability',
        detail: 'Food-grade polymer backbone ensures everyday strength & sealing.',
      },
      {
        title: 'Lower Virgin Plastic',
        detail: 'Designed to reduce fossil-plastic content compared to standard bottles.',
      },
    ],
    gallery: [
      {
        id: 'scene',
        label: 'Forest Edition',
        caption: 'Speckled ivory & kraft-tan bottles crafted for everyday hydration.',
        image: '/images/wb-hero-scene.webp',
        alt: 'Shrivana hybrid eco-friendly water bottles resting on a sunlit travertine slab in a deep forest-green botanical setting',
      },
      {
        id: 'lineup',
        label: '3 Natural Finishes',
        caption: 'Available in Ivory Speckle, Kraft Tan, and Sage Bio-Composite tones.',
        image: '/images/wb-lineup.webp',
        alt: 'Lineup of three Shrivana hybrid eco-friendly water bottles in kraft-tan, cream-speckled, and sage-green finishes',
      },
      {
        id: 'mix',
        label: 'Material Blend',
        caption: 'Pairing natural plant fibers with durable food-grade polymer resin.',
        image: '/images/wb-material-mix.webp',
        alt: 'Editorial materials collage combining plant pulp fiber, unbleached kraft cellulose, and a speckled Shrivana hybrid water bottle',
      },
      {
        id: 'detail',
        label: 'Cap & Texture',
        caption: 'Precision matte forest-green screw cap and tactile fiber-speckled wall.',
        image: '/images/wb-detail.webp',
        alt: 'Macro close-up of a speckled Shrivana hybrid eco water bottle neck, matte forest-green cap, and circular brand emblem',
      },
    ],
  },

  cta: {
    headlineLead: "Let's Build a",
    headlineAccent: 'Greener Tomorrow',
    headlineEnd: 'Together',
    description:
      'Share your SKU specs, monthly volume, or timeline — our packaging engineers will send a tailored material recommendation and quote.',
    buttonLabel: 'Request a Quote',
  },

  footer: {
    quickLinks: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Our Products', to: '/products' },
      { label: 'Sustainability', to: '/sustainability' },
    ],
    resourceLinks: [
      { label: 'FAQs', to: '/sustainability#faqs' },
      { label: 'Industries', to: '/industries' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
} as const;
