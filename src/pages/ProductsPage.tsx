import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Seo } from '@/components/ui/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { CtaSection } from '@/components/sections/CtaSection';
import { SITE } from '@/data/site';

export default function ProductsPage() {
  return (
    <>
      <Seo
        title="Products — Shrivana Eco Packaging"
        description="Explore Shrivana's eco-friendly and biodegradable plastic packaging range: polythene bags, carry bags, plastic bottles, flexible films and rolls, and garbage bags."
      />
      <PageHeader
        number="02"
        eyebrow="Product Catalog"
        titleLead="Biodegradable Plastic"
        titleAccent="Packaging"
        description="Five practical packaging lines spanning polythene bags, carry bags, plastic bottles, flexible films and rolls, and waste management bags."
      />

      <section className="bg-kraft-paper py-12 md:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8 md:space-y-14">
          {SITE.products.map((product, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={product.id}>
                <div className="grid items-center gap-6 border-b border-forest-900/12 pb-10 md:grid-cols-12 md:gap-10 md:pb-14 last:border-b-0 last:pb-0">
                  <div className={`md:col-span-5 ${reversed ? 'md:order-2 md:col-start-8' : ''}`}>
                    <Link
                      to={`/products/${product.slug}`}
                      data-cursor="View"
                      className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-ivory-200 shadow-soft"
                    >
                      <img
                        src={product.image}
                        alt={product.alt}
                        loading="lazy"
                        width={800}
                        height={1000}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-forest-900/85 px-3 py-1 font-sans text-xs font-semibold tracking-[0.18em] text-brass-300 backdrop-blur-sm">
                        {product.number}
                      </span>
                    </Link>
                  </div>

                  <div className={`md:col-span-6 ${reversed ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}>
                    <p className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
                      Collection {product.number}
                    </p>
                    <h2 className="mt-2 font-display text-3xl leading-tight text-forest-900 sm:text-4xl md:text-5xl">
                      {product.name}
                    </h2>
                    <p className="mt-3 font-accent text-2xl italic text-forest-700">
                      {product.tagline}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {product.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {product.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-forest-900/15 bg-ivory-100 px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.12em] text-forest-700 uppercase"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 grid gap-4 border-t border-forest-900/10 pt-5 text-xs sm:grid-cols-2">
                      <div>
                        <p className="font-semibold tracking-[0.14em] text-forest-900/60 uppercase">
                          Indicative MOQ
                        </p>
                        <p className="mt-1 font-medium text-forest-900">{product.moq}</p>
                      </div>
                      <div>
                        <p className="font-semibold tracking-[0.14em] text-forest-900/60 uppercase">
                          Typical Lead Time
                        </p>
                        <p className="mt-1 font-medium text-forest-900">{product.leadTime}</p>
                      </div>
                    </div>

                    <Link
                      to={`/products/${product.slug}`}
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-sm font-semibold text-ivory-50 transition hover:bg-forest-700"
                    >
                      <span>View Specifications</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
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
