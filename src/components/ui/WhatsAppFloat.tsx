import { SITE } from '@/data/site';

/**
 * Refined floating WhatsApp action button matching Shrivana's deep-forest
 * and brass aesthetic (zero blur/lag overhead, safe-area aware).
 */
export function WhatsAppFloat() {
  const href = `https://wa.me/${SITE.brand.whatsappNumber}?text=${encodeURIComponent(
    'Hello Shrivana Eco Packaging, I would like to inquire about your eco-friendly plastic packaging solutions.',
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Shrivana Eco Packaging on WhatsApp (${SITE.brand.whatsappDisplay})`}
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[90] flex items-center gap-2.5 rounded-full border border-brass-400/55 bg-forest-900 p-3 text-ivory-50 shadow-editorial transition-transform duration-200 hover:-translate-y-0.5 hover:border-brass-300 hover:bg-forest-800 active:scale-95 sm:right-6 sm:bottom-6 sm:py-2.5 sm:pr-4 sm:pl-3"
    >
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-leaf-500 text-ivory-50 sm:h-8 sm:w-8">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current sm:h-[18px] sm:w-[18px]"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.78 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.4-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38Z" />
        </svg>
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-forest-900 bg-brass-400"
        />
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="font-sans text-[10px] font-semibold tracking-[0.14em] text-brass-300 uppercase">
          WhatsApp
        </span>
        <span className="font-sans text-xs font-medium text-ivory-50">
          Chat With Us
        </span>
      </span>
    </a>
  );
}
