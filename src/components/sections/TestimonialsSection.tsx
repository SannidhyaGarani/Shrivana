import { useRef, useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SITE } from '@/data/site';

/**
 * Editorial testimonials: native peek snap carousel with progress dots on mobile,
 * scannable 3-column grid on desktop.
 */
export function TestimonialsSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const width = el.firstElementChild?.getBoundingClientRect().width ?? 1;
    const idx = Math.round(el.scrollLeft / (width + 14));
    const clamped = Math.max(0, Math.min(SITE.testimonials.length - 1, idx));
    if (clamped !== active) setActive(clamped);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative border-t border-forest-900/10 bg-ivory-100/75 py-11 text-ink md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
                06
              </span>
              <span className="h-px w-6 bg-forest-900/25" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-forest-700 uppercase">
                Client Voices
              </span>
            </div>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-[1.9rem] leading-tight tracking-[-0.02em] text-forest-900 sm:text-4xl"
            >
              Trusted for <span className="italic text-forest-700">Quality &amp; Care</span>
            </h2>
          </div>
          <p className="text-[10.5px] text-ink-muted sm:text-[11px]">
            Placeholder quotes from concept — edit in site.ts
          </p>
        </div>

        {/* Mobile snap carousel / Desktop 3-column grid */}
        <div
          ref={railRef}
          onScroll={handleScroll}
          className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-1 md:mx-0 md:mt-7 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0"
        >
          {SITE.testimonials.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.05}
              className="flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-kraft-300/45 bg-ivory-50 p-5 shadow-soft md:w-auto md:max-w-none"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-display text-4xl leading-none text-brass-400/75"
                >
                  “
                </span>
                <blockquote className="-mt-2 text-[13.5px] leading-relaxed text-forest-900 sm:text-sm">
                  {item.quote}
                </blockquote>
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-forest-900/10 pt-3.5">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-900 font-display text-xs font-medium text-ivory-50"
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-xs font-semibold text-forest-900">{item.author}</p>
                  <p className="text-[11px] text-ink-muted">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mobile indicator dots */}
        <div className="mt-4 flex items-center justify-center gap-1.5 md:hidden" aria-hidden="true">
          {SITE.testimonials.map((t, idx) => (
            <span
              key={t.id}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                idx === active ? 'w-6 bg-forest-900' : 'w-1.5 bg-forest-900/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
