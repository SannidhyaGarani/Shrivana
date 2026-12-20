import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Seo } from '@/components/ui/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { CtaSection } from '@/components/sections/CtaSection';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openQuote } = useModals();
  const product = SITE.products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="flex min-h-[75svh] flex-col items-center justify-center bg-forest-deep px-6 text-center text-ivory-50">
        <p className="font-sans text-xs tracking-[0.24em] text-brass-400 uppercase">404</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">Collection Not Found</h1>
        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass-400 px-6 py-3 text-sm font-semibold text-forest-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Products
        </Link>
      </div>
    );
  }

  const others = SITE.products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Seo
        title={`${product.name} — Shrivana Eco Packaging`}
        description={product.description}
      />

      <div className="bg-forest-deep pt-24 pb-10 text-ivory-50 md:pt-28 md:pb-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-kraft-200 uppercase transition hover:text-brass-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Collections
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-sans text-xs font-semibold tracking-[0.24em] text-brass-400 uppercase">
                Collection {product.number} / 05
              </span>
              <h1 className="mt-3 font-display text-4xl leading-[1.03] sm:text-5xl md:text-6xl">
                {product.name}
              </h1>
              <p className="mt-4 font-accent text-2xl italic text-kraft-200 sm:text-3xl">
                {product.tagline}
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-ivory-50/78 sm:text-base">
                {product.longDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openQuote(product.name)}
                  className="inline-flex items-center gap-2 rounded-full bg-brass-400 px-7 py-3.5 text-sm font-semibold text-forest-900 shadow-brass transition hover:bg-brass-300"
                >
                  <span>Request Quote for This Line</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto aspect-[4/5] max-w-[460px] overflow-hidden rounded-[32px] border border-ivory-50/15 bg-ivory-100 p-2 shadow-editorial">
                <img
                  src={product.image}
                  alt={product.alt}
                  width={800}
                  height={1000}
                  className="h-full w-full rounded-[26px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <SectionDivider
        variant="torn-to-ivory"
        topColor="var(--color-forest-900)"
        bottomColor="var(--color-ivory-50)"
      />

      {/* Technical Specification Sheet */}
      <section className="bg-kraft-paper py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3 md:px-10">
          <Reveal className="rounded-3xl border border-kraft-300/40 bg-ivory-50/85 p-7">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
              Material Composition
            </h2>
            <ul className="mt-5 space-y-3">
              {product.materials.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-sm text-forest-900">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="rounded-3xl border border-kraft-300/40 bg-ivory-50/85 p-7">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
              Formats &amp; Sizes
            </h2>
            <ul className="mt-5 space-y-3">
              {product.dimensions.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-forest-900">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16} className="rounded-3xl border border-kraft-300/40 bg-ivory-50/85 p-7">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
              Print &amp; Finishing
            </h2>
            <ul className="mt-5 space-y-3">
              {product.printOptions.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-sm text-forest-900">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Indicative Commercial Terms */}
        <div className="mx-auto mt-10 max-w-7xl px-6 md:px-10">
          <div className="grid gap-6 rounded-3xl border border-forest-900/12 bg-ivory-100/80 p-7 sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-forest-700 uppercase">
                Minimum Order (Indicative)
              </p>
              <p className="mt-1 font-display text-xl text-forest-900">{product.moq}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-forest-700 uppercase">
                Estimated Lead Time
              </p>
              <p className="mt-1 font-display text-xl text-forest-900">{product.leadTime}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-forest-700 uppercase">
                Ideal Applications
              </p>
              <p className="mt-1 text-sm text-ink-muted">{product.applications.join(' · ')}</p>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-ink-muted">
            * Placeholder specifications from concept — confirm exact tolerances, food-contact
            approvals, and pricing in formal quotation.
          </p>
        </div>
      </section>

      {/* Extra Visual Gallery for Hybrid Eco Water Bottles */}
      {product.slug === 'eco-bottles-containers' && (
        <section className="border-t border-forest-900/10 bg-kraft-paper py-10 md:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-sans text-[10px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
                  Visual Study
                </p>
                <h2 className="mt-1 font-display text-2xl text-forest-900 sm:text-3xl">
                  Hybrid Water Bottle <span className="italic text-forest-700">Views</span>
                </h2>
              </div>
              <p className="text-xs text-ink-muted">
                Composite previews — drop fresh studio shots in public/images/ anytime.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
              {SITE.waterBottleSpotlight.gallery.map((img) => (
                <figure
                  key={img.id}
                  className="overflow-hidden rounded-2xl border border-kraft-300/45 bg-ivory-100 p-2 shadow-soft"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-ivory-200">
                    <img
                      src={img.image}
                      alt={img.alt}
                      loading="lazy"
                      width={480}
                      height={360}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-1 pt-2 pb-0.5 text-[11px] font-semibold text-forest-900">
                    {img.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Collections */}
      <section className="border-t border-forest-900/10 bg-ivory-100/60 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 className="font-display text-3xl text-forest-900">Explore More Collections</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.id}
                to={`/products/${item.slug}`}
                className="group overflow-hidden rounded-3xl border border-kraft-300/35 bg-ivory-50 p-3 shadow-soft"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-ivory-200">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    width={600}
                    height={750}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 px-1 font-display text-xl text-forest-900">{item.name}</p>
                <p className="px-1 pb-2 text-xs text-ink-muted">{item.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
