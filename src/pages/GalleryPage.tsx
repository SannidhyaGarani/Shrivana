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
  { id: 'wb1', title: 'Forest Edition Water Bottles', category: 'Water Bottles', image: '/images/wb-hero-scene.webp', alt: 'Shrivana hybrid eco-friendly water bottles on sunlit travertine in deep forest backdrop' },
  { id: 'wb2', title: 'Three Natural Bio-Tones', category: 'Water Bottles', image: '/images/wb-lineup.webp', alt: 'Kraft-tan, ivory speckle, and sage hybrid eco water bottle lineup' },
  { id: 'wb3', title: 'Plant Fiber & Polymer Blend', category: 'Water Bottles', image: '/images/wb-material-mix.webp', alt: 'Material blend collage showing plant pulp, kraft fiber, and hybrid eco water bottle' },
  { id: 'wb4', title: 'Speckled Cap & Neck Detail', category: 'Water Bottles', image: '/images/wb-detail.webp', alt: 'Macro close-up of Shrivana hybrid eco water bottle shoulder, cap, and circular logo' },
  { id: 'wb5', title: 'Travertine Bottle Still Life', category: 'Water Bottles', image: '/images/wb-lifestyle.webp', alt: 'Editorial sunlit study of Shrivana hybrid eco water bottles on travertine with leaf' },
  { id: 'g1', title: 'Hybrid Eco Water Bottles', category: 'Products', image: '/images/p-bottles.webp', alt: 'Cream speckled Shrivana hybrid eco water bottles with green caps' },
  { id: 'g2', title: 'Kraft Stand-Up Pouch', category: 'Products', image: '/images/p-pouches.webp', alt: 'Unbleached kraft stand-up pouch with Shrivana logo' },
  { id: 'g3', title: 'Corrugated Mailer Carton', category: 'Products', image: '/images/p-boxes.webp', alt: 'Kraft corrugated shipping box with Shrivana logo' },
  { id: 'g4', title: 'Bagasse Food Bowls', category: 'Products', image: '/images/p-food.webp', alt: 'Natural sugarcane bagasse takeaway bowls and kraft cartons' },
  { id: 'g5', title: 'Double-Wall Coffee Cups', category: 'Products', image: '/images/p-cups.webp', alt: 'Forest-green and kraft eco paper coffee cups with lids' },
  { id: 'g6', title: 'Culinary Tableware', category: 'Industries', image: '/images/industry-food.webp', alt: 'Food and beverage sustainable table still life' },
  { id: 'g7', title: 'Apothecary Packaging', category: 'Industries', image: '/images/industry-pharma.webp', alt: 'Pharmaceutical kraft cartons and molded capsule tray' },
  { id: 'g8', title: 'Plastic-Free Unboxing', category: 'Industries', image: '/images/industry-ecommerce.webp', alt: 'E-commerce kraft boxes sealed with paper tape' },
  { id: 'g9', title: 'Clean Beauty Coffret', category: 'Industries', image: '/images/industry-cosmetics.webp', alt: 'Skincare serum and molded fiber box on travertine stone' },
  { id: 'g10', title: 'Boutique Retail Display', category: 'Industries', image: '/images/industry-retail.webp', alt: 'Kraft carry bags and forest-green retail gift boxes' },
  { id: 'g11', title: 'Deckled Kraft Fibers', category: 'Materials', image: '/images/material-kraft.webp', alt: 'Macro layers of torn unbleached kraft paper' },
  { id: 'g12', title: 'Wet-Pressed Recycled Pulp', category: 'Materials', image: '/images/material-pulp.webp', alt: 'Macro surface of molded recycled paper pulp' },
  { id: 'g13', title: 'Sugarcane Bagasse Grain', category: 'Materials', image: '/images/material-bagasse.webp', alt: 'Macro view of golden-ivory sugarcane bagasse fibers' },
  { id: 'g14', title: 'Sapling & Soil', category: 'Materials', image: '/images/about-hands.webp', alt: 'Cupped hands holding a green sapling in dark soil' },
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
        description="Visual study of Shrivana's sustainable packaging mockups, botanical material macros, and industry applications."
      />
      <PageHeader
        number="05"
        eyebrow="Visual Archive"
        titleLead="Material &"
        titleAccent="Packaging Gallery"
        description="Filter across product silhouettes, raw fiber macro textures, and real-world industry vignettes."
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
