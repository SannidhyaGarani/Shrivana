import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SITE } from '@/data/site';

/**
 * Compact 5-column product grid on desktop, luxury peek-carousel with live
 * dot progress indicator on mobile.
 */
export function ProductsShowcase() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleRailScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 1;
    const idx = Math.round(el.scrollLeft / (cardWidth + 14));
    const clamped = Math.max(0, Math.min(SITE.products.length - 1, idx));
    if (clamped !== activeSlide) setActiveSlide(clamped);
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative bg-kraft-paper py-11 text-ink md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
                01
              </span>
              <span className="h-px w-6 bg-forest-900/25" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-forest-700 uppercase">
                Our Products
              </span>
            </div>
            <h2
              id="products-heading"
              className="mt-2 font-display text-[1.9rem] leading-[1.08] tracking-[-0.02em] text-forest-900 sm:text-4xl"
            >
              Innovative Packaging <span className="italic text-forest-700">Solutions</span>
            </h2>
          </div>

          <Link
            to="/products"
            className="hidden shrink-0 items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-forest-900 uppercase transition hover:text-forest-700 sm:inline-flex"
          >
            <span>View full catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Lookbook Snap Carousel (edge-to-edge bleed with peek) / Desktop 5-Column Grid */}
        <div
          ref={railRef}
          onScroll={handleRailScroll}
          className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-7 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3 lg:grid-cols-5"
        >
          {SITE.products.map((product, idx) => (
            <Reveal
              key={product.id}
              delay={idx * 0.04}
              className="w-[76vw] max-w-[288px] shrink-0 snap-center sm:w-auto sm:max-w-none"
            >
              <Link
                to={`/products/${product.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-kraft-300/45 bg-ivory-100 p-2.5 shadow-soft transition-transform duration-200 hover:-translate-y-1 hover:shadow-editorial active:scale-[0.99] sm:rounded-2xl"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ivory-200 sm:rounded-xl">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    width={480}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-forest-900/90 px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-[0.14em] text-brass-300">
                    {product.number}
                  </span>
                  <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-ivory-50/95 text-forest-900 shadow-sm transition-colors duration-200 group-hover:bg-brass-400">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-1 pt-3 pb-1">
                  <div>
                    <h3 className="font-display text-lg leading-snug text-forest-900 transition group-hover:text-forest-700 sm:text-[17px]">
                      {product.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-ink-muted sm:text-[11px]">
                      {product.tagline}
                    </p>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {product.specs.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full border border-forest-900/12 bg-ivory-50 px-2.5 py-0.5 font-sans text-[9.5px] font-semibold tracking-[0.08em] text-forest-700 uppercase sm:px-2 sm:text-[9px]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Mobile Progress Dots + Full Catalog Pill */}
        <div className="mt-4 flex items-center justify-between sm:hidden">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {SITE.products.map((p, idx) => (
              <span
                key={p.id}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === activeSlide ? 'w-6 bg-forest-900' : 'w-1.5 bg-forest-900/20'
                }`}
              />
            ))}
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/16 bg-ivory-50 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-forest-900 uppercase"
          >
            <span>All 5 lines</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
