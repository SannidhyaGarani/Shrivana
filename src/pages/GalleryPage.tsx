import { useState } from 'react';
import { X } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Seo } from '@/components/ui/Seo';
import { CtaSection } from '@/components/sections/CtaSection';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Water Bottles' | 'Products' | 'Industries' | 'Materials';
  image: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'p1', title: 'Biodegradable Polythene Bags', category: 'Products', image: '/images/p-polythene.webp', alt: 'Frosted matte pale-sage biodegradable polythene zip-seal bags with Shrivana logo' },
  { id: 'p2', title: 'Eco-Friendly Plastic Carry Bags', category: 'Products', image: '/images/p-carrybags.webp', alt: 'Matte ivory-sage biodegradable plastic carry bag with die-cut handle and Shrivana logo' },
  { id: 'p3', title: 'Hybrid Eco Plastic Bottles', category: 'Products', image: '/images/p-bottles.webp', alt: 'Cream speckled Shrivana eco-friendly plastic water bottles with deep forest-green caps' },
  { id: 'p4', title: 'Flexible Packaging Film Rolls', category: 'Products', image: '/images/p-flexible.webp', alt: 'Two rolls of frosted translucent biodegradable flexible plastic packaging film' },
  { id: 'p5', title: 'Garbage & Waste Management Bags', category: 'Products', image: '/images/p-garbage.webp', alt: 'Rolls of matte forest-green biodegradable garbage bags with Shrivana logo wrap' },
  { id: 'wb1', title: 'Forest Edition Water Bottles', category: 'Water Bottles', image: '/images/wb-hero-scene.webp', alt: 'Shrivana hybrid eco-friendly plastic water bottles on travertine in forest backdrop' },
  { id: 'wb2', title: 'Three Bio-Tone Finishes', category: 'Water Bottles', image: '/images/wb-lineup.webp', alt: 'Lineup of three Shrivana hybrid eco-friendly plastic water bottles' },
  { id: 'wb3', title: 'Polymer & Eco Filler Blend', category: 'Water Bottles', image: '/images/wb-material-mix.webp', alt: 'Materials-lab flat-lay showing polymer pellets and hybrid eco plastic water bottle' },
  { id: 'wb4', title: 'Speckled Cap & Neck Detail', category: 'Water Bottles', image: '/images/wb-detail.webp', alt: 'Macro close-up of Shrivana hybrid eco plastic water bottle neck and green cap' },
  { id: 'wb5', title: 'Travertine Bottle Still Life', category: 'Water Bottles', image: '/images/wb-lifestyle.webp', alt: 'Sunlit studio view of Shrivana hybrid eco plastic water bottles on travertine' },
  { id: 'i1', title: 'Retail Carry Bag Display', category: 'Industries', image: '/images/industry-retail.webp', alt: 'Boutique shelf featuring matte ivory and forest-green biodegradable plastic carry bags' },
  { id: 'i2', title: 'Food & Hospitality Packaging', category: 'Industries', image: '/images/industry-food.webp', alt: 'Hospitality tabletop with flexible plastic wrap roll, dry-goods pouches, and eco water bottle' },
  { id: 'i3', title: 'Healthcare & Hygiene Supplies', category: 'Industries', image: '/images/industry-pharma.webp', alt: 'Healthcare flat-lay with frosted polythene bags, plastic bottles, and sage liner rolls' },
  { id: 'i4', title: 'E-commerce Films & Polybags', category: 'Industries', image: '/images/industry-ecommerce.webp', alt: 'Dispatch table with frosted biodegradable plastic film rolls and self-seal polybags' },
  { id: 'i5', title: 'Waste Management Liners', category: 'Industries', image: '/images/industry-waste.webp', alt: 'Minimalist utility interior with forest-green garbage bag rolls and lined waste bin' },
  { id: 'm1', title: 'Biodegradable Polymer Pellets', category: 'Materials', image: '/images/material-bagasse.webp', alt: 'Macro view of translucent ivory and sage biodegradable polymer resin granules' },
  { id: 'm2', title: 'Frosted Flexible Film', category: 'Materials', image: '/images/material-pulp.webp', alt: 'Macro close-up of silky frosted matte translucent biodegradable plastic film layers' },
  { id: 'm3', title: 'Custom Printed Film Surface', category: 'Materials', image: '/images/material-kraft.webp', alt: 'Close-up of crisp Shrivana branding printed on matte biodegradable plastic carry bag' },
  { id: 'm4', title: 'Sapling & Soil', category: 'Materials', image: '/images/about-hands.webp', alt: 'Cupped hands holding a green sapling in dark soil' },
];

const FILTERS = ['All', 'Water Bottles', 'Products', 'Industries', 'Materials'] as const;

export default function GalleryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visible =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <>
      <Seo
        title="Gallery — Shrivana Eco Packaging"
        description="Visual archive of Shrivana's eco-friendly and biodegradable plastic bags, carry bags, plastic bottles, flexible films, and waste management bags."
      />
      <PageHeader
        number="05"
        eyebrow="Visual Archive"
        titleLead="Product &"
        titleAccent="Material Gallery"
        description="Browse biodegradable polythene bags, carry bags, hybrid plastic water bottles, flexible packaging films, and waste management solutions."
      />

      <section className="bg-kraft-paper py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-7 flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    active
                      ? 'bg-forest-900 text-ivory-50 shadow-soft'
                      : 'border border-forest-900/18 bg-ivory-50 text-forest-900 hover:border-forest-900/45'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visible.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group overflow-hidden rounded-2xl border border-kraft-300/40 bg-ivory-100 p-2 text-left shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ivory-200">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    width={480}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-1">
                  <span className="truncate font-display text-sm text-forest-900">{item.title}</span>
                  <span className="shrink-0 text-[9px] font-semibold tracking-[0.14em] text-brass-500 uppercase">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-forest-900/90 p-5"
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-ivory-50/25 text-ivory-50 hover:bg-brass-400 hover:text-forest-900"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86svh] max-w-2xl overflow-hidden rounded-2xl bg-ivory-50 p-2.5 shadow-editorial"
          >
            <img
              src={selected.image}
              alt={selected.alt}
              className="max-h-[72svh] w-auto rounded-xl object-contain"
            />
            <div className="flex items-center justify-between px-2 pt-2.5 pb-1">
              <p className="font-display text-lg text-forest-900">{selected.title}</p>
              <span className="text-[11px] font-semibold tracking-[0.16em] text-brass-500 uppercase">
                {selected.category}
              </span>
            </div>
          </div>
        </div>
      )}

      <CtaSection />
    </>
  );
}
