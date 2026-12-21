import { Reveal } from '@/components/ui/Reveal';
import { SITE } from '@/data/site';

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative border-t border-forest-900/10 bg-ivory-100/75 py-11 text-ink md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
                03
              </span>
              <span className="h-px w-6 bg-forest-900/25" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-forest-700 uppercase">
                Process
              </span>
            </div>
            <h2
              id="process-heading"
              className="mt-2 font-display text-[1.9rem] leading-tight tracking-[-0.02em] text-forest-900 sm:text-4xl"
            >
              From Resin to <span className="italic text-forest-700">Packaging</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-ink-muted sm:text-sm">
            Four focused stages from polymer selection and film extrusion to custom printing and
            dispatch.
          </p>
        </div>

        <div className="relative mt-6 sm:mt-7">
          {/* Desktop horizontal botanical line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[52px] right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-leaf-500/25 via-leaf-500/70 to-brass-400/60 lg:block"
          />

          {/* Mobile compact vertical-rail horizontal row cards */}
          <div className="relative flex flex-col gap-3 lg:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[35px] w-px bg-gradient-to-b from-leaf-500/50 via-leaf-500/35 to-brass-400/55 sm:hidden"
            />
            {SITE.processSteps.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={idx * 0.04}
                className="relative flex items-center gap-3.5 rounded-2xl border border-kraft-300/40 bg-ivory-50 p-3 shadow-soft"
              >
                <div className="relative z-10 h-[56px] w-[56px] shrink-0 overflow-hidden rounded-full border-2 border-ivory-50 bg-ivory-200 ring-1 ring-leaf-500/45">
                  <img
                    src={step.image}
                    alt={step.alt}
                    loading="lazy"
                    width={120}
                    height={120}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg leading-tight text-forest-900">
                      {step.title}
                    </h3>
                    <span className="font-sans text-[10px] font-semibold tracking-[0.18em] text-brass-500">
                      {step.number}
                    </span>
                  </div>
                  <p className="font-accent text-[15px] leading-snug italic text-forest-700">
                    {step.subtitle}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Desktop 4-Column Horizontal Cards */}
          <div className="hidden gap-4 lg:grid lg:grid-cols-4">
            {SITE.processSteps.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={idx * 0.04}
                className="relative flex flex-col rounded-2xl border border-kraft-300/40 bg-ivory-50 p-4 shadow-soft"
              >
                <div className="mb-3 flex w-full items-center justify-between gap-3">
                  <div className="relative z-10 h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-ivory-50 bg-ivory-200 ring-1 ring-leaf-500/45">
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading="lazy"
                      width={120}
                      height={120}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-display text-2xl text-brass-400/60">{step.number}</span>
                </div>

                <h3 className="font-display text-lg text-forest-900">{step.title}</h3>
                <p className="font-accent text-[15px] italic text-forest-700">{step.subtitle}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{step.description}</p>
                <span className="mt-auto pt-3 font-sans text-[10px] font-semibold tracking-[0.12em] text-forest-700 uppercase">
                  {step.materialLabel}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
