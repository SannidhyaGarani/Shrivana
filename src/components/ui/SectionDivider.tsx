interface SectionDividerProps {
  variant: 'organic-to-ivory' | 'torn-to-ivory' | 'curve-to-forest' | 'curve-to-ivory';
  topColor?: string;
  bottomColor?: string;
  className?: string;
}

/**
 * Compact organic and torn-paper SVG dividers connecting alternating
 * deep-forest and warm-ivory sections without wasting vertical space.
 */
export function SectionDivider({
  variant,
  topColor = 'var(--color-forest-900)',
  bottomColor = 'var(--color-ivory-50)',
  className = '',
}: SectionDividerProps) {
  if (variant === 'torn-to-ivory') {
    return (
      <div
        aria-hidden="true"
        className={`relative -mt-px w-full overflow-hidden leading-none ${className}`}
        style={{ backgroundColor: topColor }}
      >
        <svg
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="block h-6 w-full sm:h-8 md:h-10"
        >
          <path
            d="M0,18 L52,24 L112,12 L176,25 L240,14 L312,26 L384,13 L462,22 L540,11 L624,25 L708,16 L792,10 L876,24 L958,15 L1042,26 L1124,13 L1206,24 L1288,12 L1368,23 L1440,16 L1440,42 L0,42 Z"
            fill={bottomColor}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'curve-to-forest') {
    return (
      <div
        aria-hidden="true"
        className={`relative -mb-px w-full overflow-hidden leading-none ${className}`}
        style={{ backgroundColor: bottomColor }}
      >
        <svg
          viewBox="0 0 1440 52"
          preserveAspectRatio="none"
          className="block h-7 w-full sm:h-9 md:h-12"
        >
          <path
            d="M0,52 L0,30 C320,2 680,0 1020,22 C1210,34 1340,24 1440,8 L1440,52 Z"
            fill={topColor}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'curve-to-ivory') {
    return (
      <div
        aria-hidden="true"
        className={`relative -mt-px w-full overflow-hidden leading-none ${className}`}
        style={{ backgroundColor: topColor }}
      >
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="block h-7 w-full sm:h-9 md:h-11"
        >
          <path
            d="M0,48 L0,16 C280,44 620,44 960,20 C1180,6 1320,12 1440,28 L1440,48 Z"
            fill={bottomColor}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative -mt-px w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="block h-6 w-full sm:h-8 md:h-10"
      >
        <path
          d="M0,44 L0,22 C280,4 560,38 900,18 C1160,4 1320,16 1440,30 L1440,44 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
