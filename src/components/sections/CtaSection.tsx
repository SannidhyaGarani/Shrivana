import { ArrowRight } from 'lucide-react';
import { CircularBadge } from '@/components/brand/Logo';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

export function CtaSection() {
  const { openQuote } = useModals();

  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-kraft-paper px-4 py-9 sm:px-6 md:px-8 md:py-12"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-brass-400/20 bg-forest-deep px-6 py-9 text-center text-ivory-50 shadow-editorial sm:rounded-3xl sm:px-10 sm:text-left md:px-12 md:py-12">
        <div className="relative z-10 flex flex-col items-center justify-between gap-5 lg:flex-row lg:items-center">
          {/* Mobile rotating seal centered above headline */}
          <CircularBadge tone="brass" size={76} className="sm:hidden" />

          <div className="max-w-2xl">
            <p className="font-sans text-[10px] font-semibold tracking-[0.22em] text-brass-400 uppercase">
              Start Your Transition
            </p>
            <h2
              id="cta-heading"
              className="mt-2 font-display text-[1.95rem] leading-[1.06] tracking-[-0.02em] sm:text-4xl md:text-5xl"
            >
              {SITE.cta.headlineLead}{' '}
              <span className="italic text-brass-400">{SITE.cta.headlineAccent}</span>{' '}
              {SITE.cta.headlineEnd}
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-xs leading-relaxed text-ivory-50/78 sm:mx-0 sm:mt-3 sm:text-sm">
              {SITE.cta.description}
            </p>
          </div>

          <div className="flex w-full shrink-0 items-center justify-center gap-5 sm:w-auto lg:justify-end">
            <button
              type="button"
              onClick={() => openQuote()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass-400 px-6 py-3.5 font-sans text-sm font-semibold text-forest-900 shadow-brass transition hover:-translate-y-0.5 hover:bg-brass-300 active:scale-[0.98] sm:w-auto"
            >
              <span>{SITE.cta.buttonLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <CircularBadge tone="light" size={96} className="hidden sm:inline-flex" />
          </div>
        </div>
      </div>
    </section>
  );
}
