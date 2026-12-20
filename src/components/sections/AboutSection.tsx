import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { LogoEmblem } from '@/components/brand/Logo';
import { Reveal } from '@/components/ui/Reveal';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

export function AboutSection() {
  const { openVideo } = useModals();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-forest-900/10 bg-kraft-paper py-11 text-ink md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Framed Blob Photo with subtle brass halo ring */}
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto max-w-[330px] sm:max-w-[340px]">
              <div
                aria-hidden="true"
                className="blob-mask pointer-events-none absolute -inset-2 rotate-3 border border-brass-400/45"
              />
              <button
                type="button"
                onClick={openVideo}
                aria-label="Play Shrivana story video preview"
                className="group blob-mask relative block aspect-[5/4] w-full overflow-hidden bg-forest-900 shadow-editorial lg:aspect-square"
              >
                <picture>
                  <source srcSet="/images/about-hands.avif" type="image/avif" />
                  <img
                    src={SITE.about.image}
                    alt={SITE.about.alt}
                    loading="lazy"
                    width={640}
                    height={640}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </picture>
                <span className="absolute inset-0 bg-forest-900/20 transition-colors group-hover:bg-forest-900/32" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ivory-50/70 bg-forest-900/72 px-4 py-2 text-xs font-medium text-ivory-50 shadow-soft transition-transform duration-200 group-hover:scale-105 group-hover:border-brass-400 group-hover:bg-brass-400 group-hover:text-forest-900">
                    <Play className="h-3.5 w-3.5 translate-x-px" />
                    <span className="lg:hidden">Our Story</span>
                  </span>
                </span>
              </button>
            </div>
          </Reveal>

          {/* Editorial Copy */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
                02
              </span>
              <span className="h-px w-6 bg-forest-900/25" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-forest-700 uppercase">
                {SITE.about.eyebrow}
              </span>
            </div>

            <h2
              id="about-heading"
              className="mt-2 font-display text-[1.9rem] leading-[1.08] tracking-[-0.02em] text-forest-900 sm:text-4xl"
            >
              Packaging with a <span className="italic text-forest-700">Purpose</span>
            </h2>

            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted sm:text-[15px]">
              {SITE.about.scrollRevealText}
            </p>

            <Link
              to="/about"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3 font-sans text-xs font-semibold text-ivory-50 shadow-soft transition hover:-translate-y-0.5 hover:bg-forest-700 sm:w-auto sm:py-2.5 sm:text-sm"
            >
              <span>{SITE.about.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          {/* Signature Pull-Quote: Horizontal card on mobile, editorial rail on desktop */}
          <Reveal
            delay={0.08}
            className="flex items-center gap-4 rounded-2xl border border-kraft-300/45 bg-ivory-100/80 p-4 lg:col-span-3 lg:flex-col lg:items-start lg:gap-0 lg:rounded-none lg:border-0 lg:border-l lg:border-forest-900/12 lg:bg-transparent lg:p-0 lg:pl-7"
          >
            <LogoEmblem variant="full-color" className="h-10 w-10 shrink-0 lg:h-9 lg:w-9" />
            <div>
              <blockquote className="font-accent text-2xl leading-[1.08] italic text-forest-900 lg:mt-3 lg:text-3xl">
                “A Greener Tomorrow,”
              </blockquote>
              <p className="mt-0.5 font-sans text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase lg:mt-1 lg:text-[11px]">
                with Shrivana
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
