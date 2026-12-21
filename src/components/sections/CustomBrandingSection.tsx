import { ArrowRight, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

/**
 * Custom branding & private-label showcase matching Shrivana's existing
 * compact editorial layout and palette.
 */
export function CustomBrandingSection() {
  const { openQuote } = useModals();
  const data = SITE.customBranding;
  const whatsappUrl = `https://wa.me/${SITE.brand.whatsappNumber}?text=${encodeURIComponent(
    'Hello Shrivana Eco Packaging, I would like to inquire about custom branding options for plastic packaging.',
  )}`;

  return (
    <section
      id="custom-branding"
      aria-labelledby="custom-branding-heading"
      className="relative border-t border-forest-900/10 bg-kraft-paper py-11 text-ink md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left: Product Visual */}
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-[24px] border border-kraft-300/45 bg-ivory-100 p-2 shadow-soft">
              <div className="aspect-[4/4] w-full overflow-hidden rounded-[18px] bg-ivory-200 sm:aspect-[5/4] lg:aspect-[4/4]">
                <img
                  src="/images/p-carrybags.webp"
                  alt="Custom branded matte biodegradable plastic carry bag featuring the Shrivana Eco Packaging logo"
                  loading="lazy"
                  width={640}
                  height={640}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Options & Actions */}
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-brass-400" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-forest-700 uppercase">
                {data.eyebrow}
              </span>
            </div>

            <h2
              id="custom-branding-heading"
              className="mt-2 font-display text-[1.9rem] leading-[1.08] tracking-[-0.02em] text-forest-900 sm:text-4xl"
            >
              {data.headlineLead}{' '}
              <span className="italic text-forest-700">{data.headlineAccent}</span>
            </h2>

            <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-ink-muted sm:text-[15px]">
              {data.description}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {data.options.map((opt) => (
                <div
                  key={opt.number}
                  className="rounded-2xl border border-kraft-300/45 bg-ivory-50 p-4 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg text-forest-900">{opt.title}</h3>
                    <span className="font-sans text-[10px] font-semibold tracking-[0.18em] text-brass-500">
                      {opt.number}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{opt.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openQuote('Custom Branded Plastic Packaging')}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3 font-sans text-xs font-semibold text-ivory-50 shadow-soft transition hover:-translate-y-0.5 hover:bg-forest-700 sm:flex-none sm:text-sm"
              >
                <span>Request Custom Branding</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/20 bg-ivory-50 px-5 py-3 font-sans text-xs font-semibold text-forest-900 transition hover:border-forest-700 hover:bg-ivory-100 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 text-leaf-500" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
