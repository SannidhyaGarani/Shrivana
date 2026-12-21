import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Seo } from '@/components/ui/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { CtaSection } from '@/components/sections/CtaSection';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

export default function IndustriesPage() {
  const { openQuote } = useModals();

  return (
    <>
      <Seo
        title="Industries — Shrivana Eco Packaging"
        description="Eco-friendly and biodegradable plastic packaging solutions for Retail, Food & Hospitality, Healthcare & Hygiene, E-commerce, and Waste Management."
      />
      <PageHeader
        number="04"
        eyebrow="Applications"
        titleLead="Serving Diverse"
        titleAccent="Industries"
        description="Different sectors require distinct strength, flexibility, and containment standards. Here is how Shrivana supplies tailored plastic packaging across industries."
      />

      <section className="bg-kraft-paper py-12 md:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8 md:space-y-14">
          {SITE.industries.map((industry, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={industry.id}>
                <div className="grid items-center gap-8 border-b border-forest-900/12 pb-10 md:grid-cols-12 md:pb-14 last:border-b-0 last:pb-0">
                  <div className={`md:col-span-5 ${reversed ? 'md:order-2 md:col-start-8' : ''}`}>
                    <div className="aspect-[3/4] overflow-hidden rounded-[28px] bg-ivory-200 shadow-soft">
                      <img
                        src={industry.image}
                        alt={industry.alt}
                        loading="lazy"
                        width={750}
                        height={1000}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={`md:col-span-6 ${reversed ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}>
                    <span className="font-sans text-xs font-semibold tracking-[0.22em] text-brass-500 uppercase">
                      Sector {industry.number}
                    </span>
                    <h2 className="mt-2 font-display text-3xl text-forest-900 sm:text-5xl">
                      {industry.name}
                    </h2>
                    <p className="mt-2 font-accent text-2xl italic text-forest-700">
                      {industry.headline}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {industry.description}
                    </p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {industry.solutions.map((s) => (
                        <li key={s} className="flex items-center gap-2 text-sm text-forest-900">
                          <Check className="h-4 w-4 shrink-0 text-leaf-500" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => openQuote(`Custom ${industry.name} System`)}
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-sm font-semibold text-ivory-50 transition hover:bg-forest-700"
                    >
                      <span>Discuss {industry.name} Brief</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
