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
  /** TODO: replace with verified audited data */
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
    heroHeadlineLead: 'Eco-Friendly Plastic',
    heroHeadlineAccent: 'for a Greener Future',
    heroDescription:
      'Eco-friendly and biodegradable plastic packaging solutions — polythene bags, carry bags, plastic bottles, flexible films, and waste management bags built for modern businesses.',
    signOffScript: 'Go Green, Go Sustainable',
    copyrightYear: 2026,
    email: 'shrivana.ecopackaging@gmail.com',
    phone: '+91 88218 86222',
    phoneSecondary: '+91 88218 85222',
    whatsappNumber: '918821886222',
    whatsappDisplay: '88218 86222',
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
      label: 'Biodegradable Material Tech',
      icon: 'leaf',
    },
    {
      id: 'recyclable',
      label: 'Responsible Plastic Solutions',
      icon: 'recycle',
    },
    {
      id: 'quality',
      label: 'Consistent Quality & Strength',
      icon: 'shield',
    },
    {
      id: 'partner',
      label: 'Customised Plastic Packaging',
      icon: 'handshake',
    },
  ],

  products: [
    {
      id: 'polythene',
      number: '01',
      slug: 'biodegradable-polythene-bags',
      name: 'Biodegradable Polythene Bags',
      shortName: 'Polythene Bags',
      tagline: 'Flexible polythene bags designed with biodegradable material technology.',
      description:
        'Practical, everyday polythene packaging designed for dependable containment across retail, commercial, and general packaging needs — exploring more responsible alternatives for plastic packaging.',
      longDescription:
        'Our Biodegradable Polythene Bags are developed for businesses seeking flexible, lightweight plastic packaging without compromising everyday usability. Suitable for packing goods, garments, dry essentials, and commercial supplies, each bag can be configured in custom dimensions, thickness, and printing subject to production capability. Biodegradation performance depends on material composition and environmental conditions.',
      image: '/images/p-polythene.webp',
      alt: 'Frosted matte pale-sage biodegradable polythene packaging bags arranged on warm ivory stone with the Shrivana logo',
      specs: ['Flexible Poly', 'Custom Thickness', 'Logo Printing'],
      materials: [
        'Biodegradable Polymer Formulation', // TODO: confirm exact resin/additive formulation per SKU
        'Moisture-Resistant Flexible Film',
        'Custom Gauge & Finish Options',
      ],
      applications: ['Retail Packing', 'Garments & Textiles', 'Commercial Supplies', 'General Packaging'],
      dimensions: ['Small utility bags', 'Medium flat & gusseted', 'Custom lengths & widths'], // TODO: confirm exact stock sizes
      leadTime: 'Confirmed on quotation', // TODO: replace with verified lead time
      moq: 'Confirmed per size & print', // TODO: replace with verified MOQ
      printOptions: ['Custom brand printing', 'Single or multi-colour ink', 'Plain frosted or tinted finish'],
    },
    {
      id: 'carrybags',
      number: '02',
      slug: 'eco-friendly-plastic-carry-bags',
      name: 'Eco-Friendly Plastic Carry Bags',
      shortName: 'Carry Bags',
      tagline: 'Durable plastic carry bags crafted for retail, shopping, and commerce.',
      description:
        'Clean, reliable retail carry bags combining flexible load-bearing performance with biodegradable plastic material options for supermarkets, stores, and commercial counters.',
      longDescription:
        'Designed for everyday retail and commercial handling, Shrivana Eco-Friendly Plastic Carry Bags offer convenient grip, tear resistance, and crisp brand visibility across die-cut, loop-handle, and vest-style formats. Available in custom colours, thicknesses, and printed branding subject to actual production capabilities. Note: biodegradation, compostability, and recyclability are distinct properties and depend on material composition and local conditions.',
      image: '/images/p-carrybags.webp',
      alt: 'Matte ivory-sage biodegradable plastic retail carry bag with clean handle displaying the Shrivana Eco Packaging logo',
      specs: ['Retail Ready', 'Die-Cut & Handle', 'Custom Colours'],
      materials: [
        'Biodegradable Plastic Blend', // TODO: confirm exact material specification per SKU
        'Load-Bearing Flexible Film',
        'Optional Reinforced Handle Formats',
      ],
      applications: ['Retail Stores', 'Supermarkets', 'Garment Boutiques', 'Commercial Takeaway'],
      dimensions: ['Compact boutique sizes', 'Standard grocery & retail', 'Heavy-duty commercial carry'], // TODO: confirm exact sizes
      leadTime: 'Confirmed on quotation', // TODO: replace with verified lead time
      moq: 'Confirmed per size & print', // TODO: replace with verified MOQ
      printOptions: ['Front & back brand print', 'Matte or smooth finish', 'Custom bag tint colours'],
    },
    {
      id: 'bottles',
      number: '03',
      slug: 'plastic-bottles',
      name: 'Plastic Bottles',
      shortName: 'Plastic Bottles',
      tagline: 'Plastic bottles combining eco-friendly material blends with everyday durability.',
      description:
        'Lightweight, leak-proof plastic water bottles and containers offered in varied shapes, sizes, and branding options — crafted with a blend of eco-friendly material and food-grade plastic where applicable.',
      longDescription:
        'Shrivana Plastic Bottles support drinking water, beverage, hospitality, personal care, and household packaging requirements with dependable sealing and crisp custom branding. Our signature hybrid eco-friendly water bottle range pairs durable food-grade plastic structure with natural eco-friendly filler material for a tactile matte speckled aesthetic. Final resin composition, size availability, and disposal guidance depend on the selected SKU.',
      image: '/images/p-bottles.webp',
      alt: 'Two speckled cream Shrivana eco-friendly plastic water bottles with matte deep forest-green screw caps on warm ivory travertine stone',
      specs: ['Hybrid Bio-Blend', 'Varied Sizes', 'Leak-Proof Cap'],
      materials: [
        'Food-Grade Plastic & Eco Material Blend', // TODO: verify exact polymer type & blend % per SKU
        'Leak-Proof Screw Closure',
        'Custom Branding & Finish Options',
      ],
      applications: ['Drinking Water Brands', 'Hotels & Hospitality', 'Corporate Gifting', 'Personal Care & Liquids'],
      dimensions: ['Compact bottles', 'Standard daily capacities', 'Custom moulds subject to volume'], // TODO: confirm exact ml capacities
      leadTime: 'Confirmed on quotation', // TODO: replace with verified lead time
      moq: 'Confirmed per mould & SKU', // TODO: replace with verified MOQ
      printOptions: ['Direct logo print', 'Custom colour caps', 'Sleeve or label branding'],
    },
    {
      id: 'flexible',
      number: '04',
      slug: 'flexible-plastic-packaging',
      name: 'Flexible Plastic Packaging',
      shortName: 'Flexible Packaging',
      tagline: 'Flexible plastic films, rolls, and pouches for practical storage and handling.',
      description:
        'Versatile flexible plastic packaging solutions — including packaging films and rolls — engineered for convenient storage, sealing, moisture protection, and efficient supply-chain handling.',
      longDescription:
        'Whether your operation packs dry goods, commercial components, or bulk inventory, Shrivana Flexible Plastic Packaging delivers consistent roll winding, sealability, and protective barrier performance. Films, sheets, rolls, and customised flexible formats can be specified by width, thickness, transparency, and print layout according to your equipment and production requirements.',
      image: '/images/p-flexible.webp',
      alt: 'Smooth rolls of frosted translucent biodegradable flexible plastic packaging film arranged on warm ivory stone',
      specs: ['Films & Rolls', 'Moisture Shield', 'Custom Width'],
      materials: [
        'Flexible Plastic Packaging Film', // TODO: confirm exact film grade (LDPE/biodegradable/barrier) per SKU
        'Optional Biodegradable Material Technology',
        'Heat-Sealable & Roll-Form Options',
      ],
      applications: ['Dry & Bulk Goods', 'Food-Safe Outer Wrap', 'Industrial Packing', 'Storage & Handling'],
      dimensions: ['Narrow & standard roll widths', 'Custom thickness & length', 'Cut sheets & flexible pouches'], // TODO: confirm exact roll specs
      leadTime: 'Confirmed on quotation', // TODO: replace with verified lead time
      moq: 'Confirmed per gauge & width', // TODO: replace with verified MOQ
      printOptions: ['Flexographic roll printing', 'Translucent frosted or clear film', 'Custom core & wrap specs'],
    },
    {
      id: 'garbage',
      number: '05',
      slug: 'garbage-waste-management-bags',
      name: 'Garbage & Waste Management Bags',
      shortName: 'Garbage Bags',
      tagline: 'Reliable waste collection bags for household and commercial applications.',
      description:
        'Tear-resistant garbage and waste management bags supplied in convenient rolls and loose formats for everyday household, hospitality, office, and industrial waste handling.',
      longDescription:
        'Built for clean, dependable waste collection, our Garbage & Waste Management Bags are engineered to resist leaks and punctures across residential kitchens, hotels, healthcare facilities, offices, and commercial premises. Offered in standard bin sizes, thicknesses, colour-coding options, and perforated roll formats — with biodegradable material options available depending on specification and environmental conditions.',
      image: '/images/p-garbage.webp',
      alt: 'Rolls of matte deep forest-green and sage biodegradable garbage and waste management bags on warm ivory stone',
      specs: ['Leak Resistant', 'Roll Formats', 'Household & Commercial'],
      materials: [
        'Durable Waste-Grade Plastic Film', // TODO: confirm exact blend & load rating per SKU
        'Optional Biodegradable Formulation',
        'Star-Seal or Flat-Seal Construction',
      ],
      applications: ['Households & Kitchens', 'Hotels & Hospitality', 'Offices & Facilities', 'Commercial Waste'],
      dimensions: ['Small & medium bin liners', 'Large commercial drum bags', 'Custom sizes & roll counts'], // TODO: confirm exact sizes & micron specs
      leadTime: 'Confirmed on quotation', // TODO: replace with verified lead time
      moq: 'Confirmed per size & micron', // TODO: replace with verified MOQ
      printOptions: ['Custom colour coding', 'Branded roll sleeve', 'Bulk institutional packs'],
    },
  ] as ProductCategory[],

  about: {
    eyebrow: 'About Shrivana',
    headline: 'Packaging with a Purpose',
    scrollRevealText:
      'At Shrivana Eco Packaging, we develop eco-friendly and biodegradable plastic packaging designed for real-world performance. From polythene and carry bags to plastic bottles, flexible packaging films, and waste management bags, we focus on material innovation, dependable functionality, and more responsible plastic choices.',
    pullQuote: 'A Greener Tomorrow, with Shrivana.',
    ctaLabel: 'Know More About Us',
    image: '/images/about-hands.webp',
    alt: 'Two cupped hands gently holding a young vibrant green sapling rooted in dark moist soil against soft forest bokeh',
  },

  processSteps: [
    {
      number: '01',
      title: 'Material Selection',
      subtitle: 'Polymer & Biodegradable Blends',
      description:
        'We select appropriate plastic resins and biodegradable additive or bio-blend formulations matched to the strength, flexibility, and handling needs of each product.',
      materialLabel: 'Polymer Granules & Blends',
      image: '/images/material-bagasse.webp',
      alt: 'Macro view of smooth translucent pale-ivory and sage biodegradable polymer resin pellets on warm stone',
    },
    {
      number: '02',
      title: 'Extrusion & Molding',
      subtitle: 'Films, Bags & Plastic Bottles',
      description:
        'Selected resins are extruded into smooth flexible packaging films and rolls, converted into polythene, carry, and garbage bags, or molded into lightweight plastic bottles.',
      materialLabel: 'Flexible Polymer Film',
      image: '/images/material-pulp.webp',
      alt: 'Macro close-up of silky frosted matte translucent biodegradable plastic film layers in soft light',
    },
    {
      number: '03',
      title: 'Customisation & Print',
      subtitle: 'Sizes, Thickness & Branding',
      description:
        'Bag dimensions, film gauge, bottle caps, colour tints, and crisp brand logo printing are configured around your SKU requirements and production capabilities.',
      materialLabel: 'Custom Printed Formats',
      image: '/images/material-kraft.webp',
      alt: 'Macro study of deep forest-green and ivory printed eco-friendly plastic packaging textures',
    },
    {
      number: '04',
      title: 'Quality & Dispatch',
      subtitle: 'Functional Checks & Supply',
      description:
        'Finished bags, rolls, and plastic bottles undergo sealing, thickness, and packing checks before organized dispatch to retail, commercial, and distribution partners.',
      materialLabel: 'Packaged Rolls & Units',
      image: '/images/industry-ecommerce.webp',
      alt: 'Neatly packed rolls of biodegradable plastic bags and films prepared for commercial dispatch',
    },
  ] as ProcessStep[],

  impact: {
    eyebrow: 'Our Approach in Focus',
    headline: 'Built for Practical Impact',
    subtitle:
      'Indicative overview only — biodegradation performance depends on material composition and environmental conditions. Replace placeholders with verified lab data when available.', // TODO: attach accredited lab reports before publishing numeric claims
    stats: [
      {
        id: 'recyclable',
        value: 5,
        suffix: '+',
        displayValue: '5 Core',
        label: 'Plastic Lines',
        detail: 'Polythene, carry bags, bottles, flexible films & waste bags',
        isPlaceholder: true, // TODO: confirm full SKU count
      },
      {
        id: 'trees',
        value: null,
        suffix: '',
        displayValue: 'Custom',
        label: 'Specs & Print',
        detail: 'Tailored dimensions, gauges, colours & branding options',
        isPlaceholder: false,
      },
      {
        id: 'planet',
        value: null,
        suffix: '',
        displayValue: 'Responsible',
        label: 'Plastic Tech',
        detail: 'Exploring more responsible alternatives for plastic packaging',
        isPlaceholder: false,
      },
    ] as ImpactStat[],
    calculator: {
      eyebrow: 'Illustrative Planning Estimator',
      headline: 'Estimate Packaging Volume',
      minUnits: 5000,
      maxUnits: 500000,
      step: 5000,
      defaultUnits: 50000,
      /**
       * Editable reference factors — ILLUSTRATIVE ONLY.
       * TODO: replace with verified SKU weights and accredited LCA measurements.
       */
      gramsPlasticPerUnit: 18,
      co2KgPerKgPlasticAvoided: 2.1,
      disclaimer:
        'Illustrative planning estimate only (assuming 18 g reference weight per unit). Not a guaranteed environmental saving. Biodegradation depends on material composition and environmental conditions.',
    },
  },

  industries: [
    {
      id: 'retail',
      number: '01',
      slug: 'retail-shopping',
      name: 'Retail & Shopping',
      headline: 'Practical carry solutions with refined branding',
      description:
        'Matte eco-friendly plastic carry bags, die-cut shoppers, and customised printed polythene bags built for boutiques, supermarkets, and everyday retail counters.',
      image: '/images/industry-retail.webp',
      alt: 'Boutique retail display showcasing matte ivory and deep forest-green biodegradable plastic carry bags',
      solutions: ['Plastic Carry Bags', 'Die-Cut Handle Bags', 'Printed Polythene Bags', 'Garment Packaging'],
    },
    {
      id: 'food',
      number: '02',
      slug: 'food-hospitality',
      name: 'Food & Hospitality',
      headline: 'Hygienic flexible films & hydration vessels',
      description:
        'Food-grade plastic packaging films, rolls, hybrid eco-friendly water bottles, and kitchen waste management bags supporting restaurants, cafés, and hotels.',
      image: '/images/industry-food.webp',
      alt: 'Clean hospitality still life with speckled Shrivana eco-friendly plastic water bottles and flexible food packaging',
      solutions: ['Plastic Water Bottles', 'Flexible Wrapping Films', 'Kitchen Waste Bags', 'Daily Carry Bags'],
    },
    {
      id: 'pharma',
      number: '03',
      slug: 'healthcare-hygiene',
      name: 'Healthcare & Hygiene',
      headline: 'Dependable containment for clean environments',
      description:
        'Protective biodegradable polythene bags, colour-coded waste management liners, and plastic bottles supporting clinics, pharmacies, and facility hygiene.',
      image: '/images/industry-pharma.webp',
      alt: 'Clean apothecary and healthcare arrangement with frosted polythene bags, plastic bottles, and botanical greenery',
      solutions: ['Hygiene Waste Bags', 'Protective Polythene Bags', 'Liquid Plastic Bottles', 'Sealed Pouches'],
    },
    {
      id: 'ecommerce',
      number: '04',
      slug: 'ecommerce-logistics',
      name: 'E-commerce & Logistics',
      headline: 'Lightweight, moisture-safe flexible packing',
      description:
        'Flexible plastic packaging rolls, protective films, and custom printed polybags engineered for compact storage, moisture protection, and efficient dispatch.',
      image: '/images/industry-ecommerce.webp',
      alt: 'E-commerce packing setup featuring frosted flexible plastic packaging films, rolls, and sealed polybags',
      solutions: ['Packaging Films & Rolls', 'Custom Polythene Bags', 'Protective Wraps', 'Bulk Storage Bags'],
    },
    {
      id: 'waste',
      number: '05',
      slug: 'waste-management',
      name: 'Waste & Commercial',
      headline: 'Reliable waste collection for every space',
      description:
        'Everyday household garbage bags and heavy-duty commercial waste management bags supplied in perforated rolls for homes, offices, and institutional sites.',
      image: '/images/industry-waste.webp',
      alt: 'Minimalist utility interior showing deep forest-green biodegradable garbage bag rolls and neatly lined bin',
      solutions: ['Household Garbage Bags', 'Commercial Bin Liners', 'Colour-Coded Rolls', 'Institutional Packs'],
    },
  ] as IndustryItem[],

  testimonials: [
    {
      id: 't1',
      quote:
        'Shrivana Eco Packaging delivers consistent quality across our biodegradable carry bags and everyday plastic packaging orders. Reliable finishes and smooth coordination.',
      author: 'Rahul Mehta',
      role: 'CEO',
      company: 'Green Brands',
      initials: 'RM',
      isPlaceholder: true, // TODO: replace with verified client testimonial
    },
    {
      id: 't2',
      quote:
        'Their flexible plastic films and custom-printed polythene bags align well with our shift toward more responsible packaging choices without losing durability.',
      author: 'Priya Sharma',
      role: 'Founder',
      company: 'Nature First',
      initials: 'PS',
      isPlaceholder: true, // TODO: replace with verified client testimonial
    },
    {
      id: 't3',
      quote:
        'Strong waste management bags and responsive customisation support. A practical partner for brands upgrading their plastic packaging standards.',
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
      title: 'Biodegradable Material Tech',
      body: 'Developing polythene bags, carry bags, films, and garbage bags using biodegradable plastic formulations suited to real-world packaging performance.',
    },
    {
      number: '02',
      title: 'Accurate Material Distinction',
      body: 'Biodegradable, compostable, and recyclable do not mean the same thing. We communicate end-of-life behaviour accurately based on each product composition.',
    },
    {
      number: '03',
      title: 'Functional Durability',
      body: 'Effective packaging prevents product damage, moisture loss, and spillage — balancing responsible material choices with practical everyday strength.',
    },
    {
      number: '04',
      title: 'Evidence-Led Claims',
      body: 'Biodegradation performance depends on material composition and environmental conditions. Numeric claims are only published when backed by lab reports.', // TODO: attach verified test PDFs
    },
  ],

  certifications: [
    { label: 'Material Composition & Polymer Spec Sheets', status: 'Attach verified SKU datasheet — TODO' },
    { label: 'Biodegradation Lab Reports & Test Conditions', status: 'Attach accredited report — TODO' },
    { label: 'Food-Contact Compliance (Applicable SKUs)', status: 'Attach lab certificate — TODO' },
    { label: 'Gauge, Tensile & Seal Quality Checks', status: 'Attach internal QC sheet — TODO' },
  ],

  faqs: [
    {
      question: 'What types of plastic packaging does Shrivana offer?',
      answer:
        'Our range focuses on eco-friendly and biodegradable plastic packaging: biodegradable polythene bags, eco-friendly plastic carry bags, plastic bottles (including hybrid bio-blend water bottles), flexible plastic packaging films and rolls, garbage and waste management bags, and customised plastic packaging.',
    },
    {
      question: 'Are biodegradable, compostable, and recyclable the same thing?',
      answer:
        'No. Recyclable plastics are processed back into material streams, compostable materials must meet specific disintegration standards under defined composting conditions, and biodegradable performance depends on both material composition and environmental conditions. Check SKU specifications for the exact end-of-life profile.',
    },
    {
      question: 'Can bags, films, and plastic bottles be customised with our brand?',
      answer:
        'Yes. Subject to production capability and order volume, we support custom logo printing, bag colours, dimensions, film thickness (gauge), roll widths, bottle sizes, and closure colours.',
    },
    {
      question: 'Do you share lab test reports for biodegradability claims?',
      answer:
        'We avoid making guaranteed universal biodegradation claims across all SKUs. Specific material formulations and available test documentation are shared directly during quotation so your team can evaluate performance accurately under applicable conditions.',
    },
    {
      question: 'What are your minimum order quantities and lead times?',
      answer:
        'MOQs and production timelines depend on product category, dimensions, thickness, and printing requirements. Share your brief via our quote form and our team will confirm current availability and schedules.', // TODO: verify MOQs & lead times
    },
  ] as FaqItem[],

  waterBottleSpotlight: {
    eyebrow: 'Flagship Innovation',
    headlineLead: 'Hybrid Eco-Friendly',
    headlineAccent: 'Water Bottles',
    description:
      'Engineered with a balanced mix of natural eco-friendly filler material and durable food-grade plastic — exploring more responsible alternatives for plastic water bottles while keeping every sip lightweight, strong, and leak-proof.',
    note: 'Exact material ratio, BPA-free testing, and disposal guidance vary by SKU — attach verified lab reports in src/data/site.ts.', // TODO: replace with verified lab data
    pillars: [
      {
        title: 'Eco Material Mix',
        detail: 'Natural eco-friendly filler creates a warm speckled matte finish.',
      },
      {
        title: 'Plastic Durability',
        detail: 'Food-grade plastic structure ensures everyday strength & sealing.',
      },
      {
        title: 'Custom Branding',
        detail: 'Logo printing, colour options & sizes subject to availability.',
      },
    ],
    gallery: [
      {
        id: 'scene',
        label: 'Forest Edition',
        caption: 'Speckled ivory & warm-tan plastic bottles crafted for everyday hydration.',
        image: '/images/wb-hero-scene.webp',
        alt: 'Shrivana hybrid eco-friendly plastic water bottles resting on a sunlit travertine slab in a forest-green setting',
      },
      {
        id: 'lineup',
        label: '3 Bio-Tone Finishes',
        caption: 'Shown in Ivory Speckle, Earth Tan, and Sage bio-blend finishes.',
        image: '/images/wb-lineup.webp',
        alt: 'Lineup of three Shrivana hybrid eco-friendly plastic water bottles in tan, cream-speckled, and sage-green finishes',
      },
      {
        id: 'mix',
        label: 'Material Blend',
        caption: 'Combining food-grade polymer resin with eco-friendly filler material.',
        image: '/images/wb-material-mix.webp',
        alt: 'Materials-lab visual showing polymer resin pellets, biodegradable film blend, and a speckled Shrivana plastic water bottle',
      },
      {
        id: 'detail',
        label: 'Cap & Texture',
        caption: 'Precision matte forest-green screw cap and tactile speckled bottle wall.',
        image: '/images/wb-detail.webp',
        alt: 'Macro close-up of a speckled Shrivana hybrid plastic water bottle neck, matte forest-green cap, and circular emblem',
      },
    ],
  },

  customBranding: {
    eyebrow: 'Custom Branding',
    headlineLead: 'Your Brand on Every',
    headlineAccent: 'Bag, Film & Bottle',
    description:
      'Build cohesive brand recognition across your biodegradable plastic packaging. Subject to order volume and production capability, we tailor print, colour, dimensions, and thickness around your requirements.',
    options: [
      {
        number: '01',
        title: 'Custom Logo Printing',
        detail: 'Clean single or multi-colour printing on polythene bags, carry bags, garbage bag wraps, and plastic bottles.',
      },
      {
        number: '02',
        title: 'Sizes & Thickness',
        detail: 'Configured bag widths, lengths, roll formats, bottle capacities, and film gauge suited to your application.',
      },
      {
        number: '03',
        title: 'Colours & Finishes',
        detail: 'Matte, frosted, tinted, and brand-matched colour options across bags, closures, and flexible films.',
      },
      {
        number: '04',
        title: 'Private-Label Packs',
        detail: 'Coordinated packaging runs for retail counters, hospitality groups, distributors, and commercial brands.',
      },
    ],
  },

  cta: {
    headlineLead: "Let's Build a",
    headlineAccent: 'Greener Tomorrow',
    headlineEnd: 'Together',
    description:
      'Share your bag sizes, film gauge, bottle volume, or custom print requirements — our packaging team will recommend suitable plastic packaging options and pricing.',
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
