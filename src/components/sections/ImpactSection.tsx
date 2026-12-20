import { useState } from 'react';
import { Globe, Recycle, Sprout } from 'lucide-react';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { SITE } from '@/data/site';

export function ImpactSection() {
  const calc = SITE.impact.calculator;
  const [units, setUnits] = useState<number>(calc.defaultUnits);

  const kgPlasticSaved = (units * calc.gramsPlasticPerUnit) / 1000;
  const kgCo2Estimated = kgPlasticSaved * calc.co2KgPerKgPlasticAvoided;

  const getIcon = (id: string) => {
    if (id === 'recyclable') return <Recycle className="h-4 w-4 text-leaf-400 sm:h-5 sm:w-5" strokeWidth={1.7} />;
    if (id === 'trees') return <Sprout className="h-4 w-4 text-leaf-400 sm:h-5 sm:w-5" strokeWidth={1.7} />;
    return <Globe className="h-4 w-4 text-leaf-400 sm:h-5 sm:w-5" strokeWidth={1.7} />;
  };

  return (
    <div className="relative bg-ivory-100/75">
      <SectionDivider
        variant="curve-to-forest"
        topColor="var(--color-forest-900)"
        bottomColor="transparent"
      />
      <section
        id="impact"
        aria-labelledby="impact-heading"
        className="relative overflow-hidden bg-forest-deep py-10 text-ivory-50 md:py-14"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left: Stats + Compact Calculator */}
          <div className="lg:col-span-8">
            {/* Header row with compact globe tucked beside title on mobile */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-400 uppercase">
                    04
                  </span>
                  <span className="h-px w-6 bg-ivory-50/25" aria-hidden="true" />
                  <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-kraft-200 uppercase">
                    Impact
                  </span>
                </div>
                <h2
                  id="impact-heading"
                  className="mt-2 font-display text-[1.9rem] leading-[1.06] text-ivory-50 sm:text-4xl"
                >
                  Our Impact <span className="italic text-brass-400">in Numbers</span>
                </h2>
                <p className="mt-1.5 text-[10.5px] text-ivory-50/58 sm:text-[11px]">
                  Illustrative benchmarks — edit verified LCA values in site.ts.
                </p>
              </div>

              {/* Compact globe preview beside heading on mobile only */}
              <img
                src="/images/earth.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={140}
                height={140}
                className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28 lg:hidden"
              />
            </div>

            {/* Compact 3-across metrics strip on mobile AND desktop */}
            <div className="mt-5 grid grid-cols-3 divide-x divide-ivory-50/12 border-y border-ivory-50/12">
              {SITE.impact.stats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`py-3.5 sm:py-5 ${
                    idx === 0 ? 'pr-2 sm:pr-5' : idx === 1 ? 'px-2 sm:px-5' : 'pl-2 sm:pl-5'
                  }`}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                    {getIcon(stat.id)}
                    <p className="font-display text-lg leading-none text-ivory-50 sm:text-3xl">
                      {stat.displayValue}
                    </p>
                  </div>
                  <p className="mt-1 font-sans text-[9.5px] font-semibold tracking-[0.12em] text-kraft-200 uppercase sm:text-[11px] sm:tracking-[0.14em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Touch-Friendly Plastic-Saved Calculator */}
            <div className="mt-5 rounded-2xl border border-ivory-50/14 bg-forest-800/75 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base text-ivory-50 sm:text-lg">
                  {calc.headline}
                </h3>
                <p className="font-display text-base text-brass-300 sm:text-lg">
                  {units.toLocaleString()}{' '}
                  <span className="font-sans text-[10px] tracking-[0.12em] text-ivory-50/65 uppercase">
                    units / yr
                  </span>
                </p>
              </div>

              <div className="mt-3.5">
                <label htmlFor="plastic-slider" className="sr-only">
                  Annual packaging units slider
                </label>
                <input
                  id="plastic-slider"
                  type="range"
                  min={calc.minUnits}
                  max={calc.maxUnits}
                  step={calc.step}
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="shrivana-slider"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
                <div className="rounded-xl bg-forest-900/50 px-3 py-2.5 sm:rounded-none sm:bg-transparent sm:p-0">
                  <p className="text-[9.5px] tracking-[0.12em] text-ivory-50/60 uppercase sm:text-[10px]">
                    Plastic Avoided
                  </p>
                  <p className="mt-0.5 font-display text-xl text-leaf-400 sm:text-2xl">
                    {kgPlasticSaved.toLocaleString(undefined, { maximumFractionDigits: 0 })} kg
                  </p>
                </div>
                <div className="rounded-xl bg-forest-900/50 px-3 py-2.5 sm:rounded-none sm:bg-transparent sm:p-0">
                  <p className="text-[9.5px] tracking-[0.12em] text-ivory-50/60 uppercase sm:text-[10px]">
                    CO₂e Differential
                  </p>
                  <p className="mt-0.5 font-display text-xl text-ivory-50 sm:text-2xl">
                    {kgCo2Estimated.toLocaleString(undefined, { maximumFractionDigits: 0 })} kg
                  </p>
                </div>
                <p className="col-span-2 text-[10px] leading-relaxed text-ivory-50/50 sm:max-w-xs">
                  * Illustrative estimate (18 g plastic/unit). Update factors in site.ts.
                </p>
              </div>
            </div>
          </div>

          {/* Right Desktop Globe */}
          <div className="hidden items-center justify-center lg:col-span-4 lg:flex">
            <img
              src="/images/earth.webp"
              alt="Botanical Earth globe surrounded by emerald leaves representing sustainable packaging impact"
              loading="lazy"
              width={400}
              height={400}
              className="w-full max-w-[330px] object-contain"
            />
          </div>
        </div>
      </section>
      <SectionDivider
        variant="curve-to-ivory"
        topColor="var(--color-forest-900)"
        bottomColor="var(--color-ivory-50)"
      />
    </div>
  );
}
