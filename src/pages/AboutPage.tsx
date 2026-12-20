import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Seo } from '@/components/ui/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { CtaSection } from '@/components/sections/CtaSection';
import { LogoEmblem } from '@/components/brand/Logo';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

export default function AboutPage() {
  const { openQuote } = useModals();

  return (
    <>
      <Seo
        title="About Us — Shrivana Eco Packaging"
        description="Learn how Shrivana Eco Packaging pairs agricultural fibers, unbleached kraft architecture, and calm material discipline to replace single-use plastics."
      />
      <PageHeader
        number="01"
        eyebrow="About Shrivana"
        titleLead="Packaging with a"
        titleAccent="Purpose"
        description="We believe sustainable packaging should never feel like a compromise. Shrivana blends tactile botanical materials with industrial precision for brands shaping a calmer, cleaner tomorrow."
      />

      <section className="bg-kraft-paper py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="blob-mask overflow-hidden shadow-editorial">
              <img
                src="/images/about-hands.webp"
                alt="Hands cradling a green sapling in dark soil"
                loading="lazy"
                width={800}
                height={1000}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="font-sans text-[11px] font-semibold tracking-[0.24em] text-forest-700 uppercase">
              Our Philosophy
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-forest-900 sm:text-5xl">
              Designed like a materials lab, <span className="italic text-forest-700">grounded in nature</span>.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-muted">
              {SITE.about.scrollRevealText}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Every brief begins with two questions: how can this format protect the product better
              in transit, and how cleanly can it re-enter the recycling or composting stream after
              unboxing? From custom molded-pulp inserts to unbleached kraft mailers, our catalog is
              structured around material clarity rather than glossy lamination.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-forest-900/12 pt-8">
              <LogoEmblem variant="full-color" className="h-12 w-12" />
              <div>
                <p className="font-accent text-2xl italic text-forest-900">
                  “{SITE.about.pullQuote}”
                </p>
                <p className="text-xs tracking-[0.16em] text-ink-muted uppercase">
                  Design Ethos · {SITE.brand.shortName}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-forest-900/10 bg-ivory-100/70 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {SITE.sustainabilityPillars.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08} className="border-t border-forest-900/20 pt-6">
                <span className="font-sans text-xs font-semibold tracking-[0.2em] text-brass-500">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-display text-2xl text-forest-900">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{pillar.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => openQuote()}
              className="inline-flex items-center gap-2.5 rounded-full bg-forest-900 px-8 py-4 text-sm font-semibold text-ivory-50 shadow-soft transition hover:bg-forest-700"
            >
              <span>Request a Sample Kit</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
