import { Seo } from '@/components/ui/Seo';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustMarquee } from '@/components/sections/TrustMarquee';
import { ProductsShowcase } from '@/components/sections/ProductsShowcase';
import { WaterBottleShowcase } from '@/components/sections/WaterBottleShowcase';
import { AboutSection } from '@/components/sections/AboutSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ImpactSection } from '@/components/sections/ImpactSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { CustomBrandingSection } from '@/components/sections/CustomBrandingSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CtaSection } from '@/components/sections/CtaSection';

export default function HomePage() {
  return (
    <>
      <Seo
        title="Shrivana Eco Packaging — Eco-Friendly & Biodegradable Plastic Packaging"
        description="Pack Today. Protect Tomorrow. Eco-friendly and biodegradable plastic packaging solutions — polythene bags, carry bags, plastic bottles, flexible films, and garbage bags."
      />
      <HeroSection />
      <SectionDivider
        variant="torn-to-ivory"
        topColor="var(--color-forest-900)"
        bottomColor="var(--color-ivory-50)"
      />
      <TrustMarquee />
      <ProductsShowcase />
      <SectionDivider
        variant="curve-to-forest"
        topColor="var(--color-forest-900)"
        bottomColor="var(--color-ivory-50)"
      />
      <WaterBottleShowcase />
      <SectionDivider
        variant="curve-to-ivory"
        topColor="var(--color-forest-900)"
        bottomColor="var(--color-ivory-50)"
      />
      <AboutSection />
      <ProcessSection />
      <ImpactSection />
      <IndustriesSection />
      <CustomBrandingSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
