import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

/**
 * Compact, mobile-first spotlight section showcasing Shrivana's signature
 * hybrid eco-friendly water bottle (mix of plant fiber + recyclable plastic).
 */
export function WaterBottleShowcase() {
  const { openQuote } = useModals();
  const data = SITE.waterBottleSpotlight;
  const [selected, setSelected] = useState(0);
  const current = data.gallery[selected];

  return (
    <section
      id="water-bottles"
      aria-labelledby="water-bottles-heading"
      className="relative border-t border-ivory-50/10 bg-forest-deep py-11 text-ivory-50 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive Image Showcase */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[24px] border border-ivory-50/14 bg-forest-800/60 shadow-editorial">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  width={960}
                  height={720}
                  className="h-full w-full object-cover transition-opacity duration-200"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-forest-900/90 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3">
                <p className="text-xs font-medium text-ivory-50/92 sm:text-[13px]">
                  {current.caption}
                </p>
                <span className="shrink-0 rounded-full bg-brass-400 px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-[0.14em] text-forest-900 uppercase">
                  {current.label}
                </span>
              </div>
            </div>

            {/* Thumbnail Switcher Rail */}
            <div className="no-scrollbar mt-3 grid grid-cols-4 gap-2.5">
              {data.gallery.map((item, idx) => {
                const active = idx === selected;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(idx)}
                    aria-label={`View ${item.label}`}
                    aria-pressed={active}
                    className={`group overflow-hidden rounded-xl border p-1 transition ${
                      active
                        ? 'border-brass-400 bg-forest-800'
                        : 'border-ivory-50/14 bg-forest-900/50 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                      <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        width={220}
                        height={165}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <p
                      className={`mt-1 truncate text-center font-sans text-[9.5px] font-semibold tracking-[0.06em] uppercase sm:text-[10px] ${
                        active ? 'text-brass-300' : 'text-ivory-50/70'
                      }`}
                    >
                      {item.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: Editorial Copy & Material Breakdown */}
          <Reveal delay={0.06} className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-brass-400" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-300 uppercase">
                {data.eyebrow}
              </span>
            </div>

            <h2
              id="water-bottles-heading"
              className="mt-2.5 font-display text-[1.95rem] leading-[1.06] tracking-[-0.02em] sm:text-4xl md:text-[2.65rem]"
            >
              {data.headlineLead}{' '}
              <span className="italic text-brass-400">{data.headlineAccent}</span>
            </h2>

            <p className="mt-3 text-[13.5px] leading-relaxed text-ivory-50/82 sm:text-[15px]">
              {data.description}
            </p>

            {/* 3 Hybrid Material Pillars */}
            <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
              {data.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-ivory-50/12 bg-forest-800/60 p-3.5"
                >
                  <div className="flex items-center gap-1.5 text-leaf-400">
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <h3 className="font-sans text-xs font-semibold text-ivory-50">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-ivory-50/68">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openQuote('Eco Bottles & Water Bottles')}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brass-400 px-5 py-3 font-sans text-xs font-semibold text-forest-900 shadow-brass transition hover:-translate-y-0.5 hover:bg-brass-300 sm:flex-none sm:text-sm"
              >
                <span>Quote Water Bottles</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/products/eco-bottles-containers"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ivory-50/24 px-5 py-3 font-sans text-xs font-medium text-ivory-50 transition hover:border-brass-400/60 hover:text-brass-300 sm:text-sm"
              >
                <span>View Specs</span>
              </Link>
            </div>

            <p className="mt-3.5 text-[10.5px] leading-relaxed text-ivory-50/50">
              * {data.note}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
