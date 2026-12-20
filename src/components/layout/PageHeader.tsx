import { SectionDivider } from '@/components/ui/SectionDivider';

interface PageHeaderProps {
  number: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description: string;
}

/**
 * Compact deep-forest header reused across inner pages (instant paint).
 */
export function PageHeader({
  number,
  eyebrow,
  titleLead,
  titleAccent,
  description,
}: PageHeaderProps) {
  return (
    <div className="relative bg-forest-deep text-ivory-50">
      <div className="relative mx-auto max-w-7xl px-5 pt-24 pb-10 sm:px-8 md:pt-28 md:pb-14">
        <div className="mb-3 flex items-center gap-2.5">
          <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-400 uppercase">
            {number}
          </span>
          <span className="h-px w-7 bg-ivory-50/25" aria-hidden="true" />
          <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-kraft-200 uppercase">
            {eyebrow}
          </span>
        </div>

        <h1 className="max-w-3xl font-display text-3xl leading-[1.06] tracking-[-0.02em] sm:text-4xl md:text-5xl">
          {titleLead} <span className="italic text-brass-400">{titleAccent}</span>
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-50/78 sm:text-[15px]">
          {description}
        </p>
      </div>
      <SectionDivider
        variant="torn-to-ivory"
        topColor="transparent"
        bottomColor="var(--color-ivory-50)"
      />
    </div>
  );
}
