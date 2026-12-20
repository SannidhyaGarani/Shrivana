import { Handshake, Leaf, Recycle, ShieldCheck } from 'lucide-react';
import { SITE } from '@/data/site';

function BadgeIcon({ id }: { id: string }) {
  switch (id) {
    case 'leaf':
      return <Leaf className="h-4 w-4 text-leaf-500" strokeWidth={1.8} />;
    case 'recycle':
      return <Recycle className="h-4 w-4 text-leaf-500" strokeWidth={1.8} />;
    case 'shield':
      return <ShieldCheck className="h-4 w-4 text-leaf-500" strokeWidth={1.8} />;
    default:
      return <Handshake className="h-4 w-4 text-leaf-500" strokeWidth={1.8} />;
  }
}

export function TrustMarquee() {
  const track = [...SITE.trustBadges, ...SITE.trustBadges, ...SITE.trustBadges, ...SITE.trustBadges];

  return (
    <section
      id="trust-strip"
      aria-label="Brand commitments"
      className="relative overflow-hidden border-y border-kraft-300/35 bg-kraft-paper py-3.5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ivory-50 to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ivory-50 to-transparent sm:w-20" />

      <div className="animate-marquee items-center">
        {track.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="flex shrink-0 items-center gap-2.5 px-6 sm:px-9"
            aria-hidden={idx >= SITE.trustBadges.length}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-forest-700/15 bg-white/85">
              <BadgeIcon id={item.icon} />
            </span>
            <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-forest-900 uppercase sm:text-xs">
              {item.label}
            </span>
            <span aria-hidden="true" className="ml-4 h-1 w-1 rounded-full bg-brass-400/80" />
          </div>
        ))}
      </div>
    </section>
  );
}
