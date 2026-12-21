import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { CircularBadge } from '@/components/brand/Logo';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

export function HeroSection() {
  const { openVideo } = useModals();

  return (
    <section className="relative flex min-h-[580px] w-full items-center overflow-hidden bg-forest-900 pt-20 pb-8 text-ivory-50 sm:pt-24 sm:pb-12 lg:min-h-[640px] lg:max-h-[780px] lg:pb-10">
      {/* Static GPU-friendly backdrop */}
      <div className="absolute inset-0">
        <picture>
          <source srcSet="/images/hero-bg.avif" type="image/avif" />
          <img
            src="/images/hero-bg.webp"
            alt="Dark deep forest-green botanical backdrop with tropical ferns, golden sunbeams, and raw travertine stone slab"
            width={1920}
            height={1080}
            className="h-full w-full object-cover object-[72%_center] sm:object-center"
            fetchPriority="high"
          />
        </picture>
        {/* Stronger vertical readability scrim on phones, editorial side scrim on desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-forest-900/82 via-forest-900/68 to-forest-900/95 lg:bg-gradient-to-r lg:from-forest-900/92 lg:via-forest-900/64 lg:to-forest-900/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-t from-forest-900 via-transparent to-forest-900/40 lg:block"
        />
      </div>

      {/* Balanced Mobile-First Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left / Top Editorial Typography */}
        <div className="lg:col-span-6">
          <div className="mb-3 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
            <span className="h-px w-6 bg-brass-400 sm:w-8" aria-hidden="true" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.22em] text-kraft-200 uppercase sm:text-[11px] sm:tracking-[0.24em]">
              {SITE.brand.heroEyebrow}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.25rem,8.4vw,4.35rem)] leading-[1.02] font-medium tracking-[-0.025em] text-ivory-50">
            {SITE.brand.heroHeadlineLead}
            <span className="mt-0.5 block italic text-brass-400 sm:mt-1">
              {SITE.brand.heroHeadlineAccent}
            </span>
          </h1>

          <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-ivory-50/84 sm:mt-4 sm:text-[15px]">
            {SITE.brand.heroDescription}
          </p>

          {/* Compact Thumb-Friendly Dual CTAs */}
          <div className="mt-5 flex items-center gap-2.5 sm:mt-6 sm:gap-3">
            <Link
              to="/products"
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-brass-400 px-4 py-3 font-sans text-xs font-semibold text-forest-900 shadow-brass transition hover:-translate-y-0.5 hover:bg-brass-300 active:scale-[0.98] sm:flex-none sm:gap-2 sm:px-6 sm:text-sm"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>

            <button
              type="button"
              onClick={openVideo}
              className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ivory-50/24 bg-forest-900/60 px-3.5 py-2.5 text-xs font-medium text-ivory-50 transition hover:border-brass-400/60 hover:bg-forest-900/85 active:scale-[0.98] sm:gap-2.5 sm:px-4 sm:py-2 sm:text-sm"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-ivory-50/40 transition group-hover:border-brass-400 group-hover:bg-brass-400 group-hover:text-forest-900 sm:h-7 sm:w-7">
                <Play className="h-2.5 w-2.5 translate-x-0.5 sm:h-3 sm:w-3" />
              </span>
              <span>Watch Film</span>
            </button>
          </div>
        </div>

        {/* Right / Bottom Framed Product Trio + Signature Circular Seal */}
        <div className="relative flex items-end justify-center pt-2 lg:col-span-6 lg:justify-end lg:pt-0">
          {/* Circular seal visible gracefully on both mobile & desktop */}
          <div className="absolute -top-1 right-1 z-20 sm:top-0 sm:right-auto sm:left-2 lg:left-4">
            <CircularBadge tone="brass" size={68} className="sm:hidden" />
            <CircularBadge tone="brass" size={88} className="hidden sm:inline-flex" />
          </div>

          <div className="relative w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[540px]">
            {/* Soft botanical grounding glow behind products on mobile */}
            <div
              aria-hidden="true"
              className="absolute inset-x-6 bottom-0 h-14 rounded-full bg-leaf-500/12 blur-2xl lg:hidden"
            />
            <picture>
              <source srcSet="/images/hero-products.avif" type="image/avif" />
              <img
                src="/images/hero-products.webp"
                alt="Shrivana biodegradable plastic carry bag, matte forest-green waste management bag roll, and hybrid eco-friendly plastic water bottle"
                width={1080}
                height={700}
                className="relative z-10 h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(6,18,11,0.58)]"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
