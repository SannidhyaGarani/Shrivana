import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/data/site';

/**
 * Expanding accordion on desktop; balanced magazine bento grid on mobile
 * (Food & Beverage featured wide at top, 2x2 grid below — zero orphan cards).
 */
export function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative bg-kraft-paper py-11 text-ink md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
                05
              </span>
              <span className="h-px w-6 bg-forest-900/25" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-forest-700 uppercase">
                Our Applications
              </span>
            </div>
            <h2
              id="industries-heading"
              className="mt-2 font-display text-[1.9rem] leading-tight tracking-[-0.02em] text-forest-900 sm:text-4xl"
            >
              Serving Diverse <span className="italic text-forest-700">Industries</span>
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-ink-muted sm:text-sm">
            Tailored eco-packaging engineered across five core sectors.
          </p>
        </div>

        {/* Desktop Expanding Accordion */}
        <div className="mt-7 hidden h-[360px] gap-2.5 lg:flex">
          {SITE.industries.map((industry, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={industry.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`relative cursor-pointer overflow-hidden rounded-2xl bg-forest-900 transition-[flex-grow] duration-300 ease-out focus-visible:ring-2 focus-visible:ring-brass-400 ${
                  isActive ? 'flex-[4]' : 'flex-[1]'
                }`}
              >
                <img
                  src={industry.image}
                  alt={industry.alt}
                  loading="lazy"
                  width={600}
                  height={800}
                  className={`h-full w-full object-cover transition-opacity duration-200 ${
                    isActive ? 'opacity-92' : 'opacity-50'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${
                    isActive
                      ? 'bg-gradient-to-t from-forest-900/92 via-forest-900/35 to-forest-900/10'
                      : 'bg-forest-900/55'
                  }`}
                />

                <span className="absolute top-3.5 left-3.5 font-sans text-[11px] font-semibold tracking-[0.18em] text-brass-300">
                  {industry.number}
                </span>

                {!isActive && (
                  <div className="absolute inset-x-0 bottom-6 flex justify-center">
                    <span className="origin-center -rotate-90 whitespace-nowrap font-display text-lg text-ivory-50/92">
                      {industry.name}
                    </span>
                  </div>
                )}

                {isActive && (
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-ivory-50">
                    <div className="max-w-sm">
                      <p className="font-accent text-lg italic text-brass-300">
                        {industry.headline}
                      </p>
                      <h3 className="font-display text-3xl leading-tight">{industry.name}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ivory-50/84">
                        {industry.description}
                      </p>
                    </div>
                    <Link
                      to="/industries"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Explore ${industry.name} packaging solutions`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brass-400 text-forest-900 transition hover:bg-brass-300"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Balanced Bento Grid (no orphan card!) */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
          {SITE.industries.map((industry, idx) => {
            const isHero = idx === 0;
            return (
              <Link
                key={industry.id}
                to="/industries"
                className={`group relative flex flex-col justify-end overflow-hidden rounded-[20px] bg-forest-900 p-4 text-ivory-50 shadow-soft active:scale-[0.985] ${
                  isHero
                    ? 'col-span-2 aspect-[16/9] sm:col-span-2 sm:aspect-[16/10]'
                    : 'aspect-[4/4.3]'
                }`}
              >
                <img
                  src={industry.image}
                  alt={industry.alt}
                  loading="lazy"
                  width={isHero ? 720 : 400}
                  height={isHero ? 420 : 450}
                  className="absolute inset-0 h-full w-full object-cover opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-900/92 via-forest-900/32 to-transparent"
                />
                <span className="absolute top-3 left-3 rounded-full bg-forest-900/70 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.16em] text-brass-300">
                  {industry.number}
                </span>
                <div className="relative z-10 flex items-end justify-between gap-2">
                  <div>
                    {isHero && (
                      <p className="font-accent text-base italic text-brass-300">
                        {industry.headline}
                      </p>
                    )}
                    <h3
                      className={`font-display leading-tight ${
                        isHero ? 'text-2xl' : 'text-[17px]'
                      }`}
                    >
                      {industry.name}
                    </h3>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brass-400/90 text-forest-900">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
