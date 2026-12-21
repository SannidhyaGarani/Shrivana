import { useState } from 'react';
import { ChevronDown, FileCheck2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Seo } from '@/components/ui/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { ImpactSection } from '@/components/sections/ImpactSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { SITE } from '@/data/site';

export default function SustainabilityPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Seo
        title="Sustainability — Shrivana Eco Packaging"
        description="How Shrivana approaches biodegradable plastic packaging technology, clear material distinctions, and evidence-led specifications."
      />
      <PageHeader
        number="03"
        eyebrow="Sustainability"
        titleLead="Responsible Plastic"
        titleAccent="Technology"
        description="Exploring more responsible alternatives for plastic packaging through biodegradable material technology, practical durability, and transparent SKU-level specifications."
      />

      <section className="bg-kraft-paper py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {SITE.sustainabilityPillars.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08} className="border-t border-forest-900/20 pt-6">
                <span className="font-sans text-xs font-semibold tracking-[0.2em] text-brass-500">
                  {pillar.number}
                </span>
                <h2 className="mt-3 font-display text-2xl text-forest-900">{pillar.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{pillar.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-kraft-300/45 bg-ivory-50 p-7 sm:p-10">
            <p className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
              Documentation Roadmap
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest-900">
              Certifications &amp; Verification Scope
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              Below are placeholder verification tracks. Replace each row with verified test reports
              and certificate numbers before publishing final environmental claims.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {SITE.certifications.map((cert) => (
                <div
                  key={cert.label}
                  className="flex items-start gap-3 rounded-2xl border border-forest-900/10 bg-ivory-100/75 p-4"
                >
                  <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" />
                  <div>
                    <p className="text-sm font-semibold text-forest-900">{cert.label}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{cert.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProcessSection />
      <ImpactSection />

      {/* FAQs */}
      <section id="faqs" className="bg-kraft-paper py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="text-center">
            <p className="font-sans text-[11px] font-semibold tracking-[0.24em] text-forest-700 uppercase">
              Common Questions
            </p>
            <h2 className="mt-3 font-display text-4xl text-forest-900 sm:text-5xl">
              Frequently Asked <span className="italic text-forest-700">Questions</span>
            </h2>
          </div>

          <div className="mt-12 divide-y divide-forest-900/14 border-y border-forest-900/14">
            {SITE.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-xl text-forest-900 sm:text-2xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-forest-700 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-brass-500' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
