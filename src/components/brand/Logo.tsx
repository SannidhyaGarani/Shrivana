import type { SVGProps } from 'react';

export type LogoVariant = 'full-color' | 'white-on-green' | 'mono' | 'badge';

interface LogoMarkProps extends SVGProps<SVGSVGElement> {
  variant?: LogoVariant;
  /** Render the wordmark beneath or beside the emblem */
  layout?: 'mark' | 'horizontal' | 'stacked';
}

const PALETTE: Record<
  LogoVariant,
  {
    s: string;
    leaf: string;
    leafVein: string;
    bottle: string;
    topArc: string;
    bottomArc: string;
    wordmark: string;
    tagline: string;
    rule: string;
    badgeBg?: string;
    badgeRing?: string;
  }
> = {
  'full-color': {
    s: '#0F2A1B',
    leaf: '#6BAE4A',
    leafVein: '#1E4D32',
    bottle: '#9E8258',
    topArc: '#6BAE4A',
    bottomArc: '#9E8258',
    wordmark: '#0F2A1B',
    tagline: '#1E4D32',
    rule: '#C6A15B',
  },
  'white-on-green': {
    s: '#F7F3EA',
    leaf: '#6BAE4A',
    leafVein: '#1E4D32',
    bottle: '#C6A15B',
    topArc: '#6BAE4A',
    bottomArc: '#C6A15B',
    wordmark: '#F7F3EA',
    tagline: '#C8B08A',
    rule: '#C6A15B',
  },
  mono: {
    s: 'currentColor',
    leaf: 'currentColor',
    leafVein: 'var(--color-ivory-50, #F7F3EA)',
    bottle: 'currentColor',
    topArc: 'currentColor',
    bottomArc: 'currentColor',
    wordmark: 'currentColor',
    tagline: 'currentColor',
    rule: 'currentColor',
  },
  badge: {
    s: '#F7F3EA',
    leaf: '#6BAE4A',
    leafVein: '#0F2A1B',
    bottle: '#C6A15B',
    topArc: '#6BAE4A',
    bottomArc: '#C6A15B',
    wordmark: '#F7F3EA',
    tagline: '#C8B08A',
    rule: '#C6A15B',
    badgeBg: '#0F2A1B',
    badgeRing: '#C6A15B',
  },
};

/**
 * Faithful vector trace of the SHRIVANA ECO PACKAGING emblem:
 * open circular swoosh, high-contrast serif S monogram, botanical leaf
 * tucked along the left waist, and bottle silhouette behind the right shoulder.
 *
 * NOTE: Traced from public/brand/website-concept.jpg (Image 2 brand sheet
 * was not attached). Replace path geometry if Image 2 provides higher-res curves.
 */
export function LogoEmblem({
  variant = 'full-color',
  className = 'h-10 w-10',
  ...props
}: { variant?: LogoVariant } & SVGProps<SVGSVGElement>) {
  const c = PALETTE[variant];

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {variant === 'badge' && (
        <>
          <circle cx="50" cy="50" r="48.5" fill={c.badgeBg} />
          <circle
            cx="50"
            cy="50"
            r="44.5"
            stroke={c.badgeRing}
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />
        </>
      )}
      <g transform={variant === 'badge' ? 'translate(13 13) scale(0.74)' : undefined}>
        {/* Upper-left tapered open circular arc */}
        <path
          d="M21 67C13.4 55.2 12.8 38.2 21.8 25.2C30.4 12.8 46.5 8.2 61.2 12.4C64.4 13.3 67.4 14.8 70 16.6C64.8 13.3 58.6 11.4 52 11.2C33.6 10.6 18 24.4 16.4 42.6C15.6 51.4 17.6 59.8 21.8 66.8Z"
          fill={c.topArc}
        />
        {/* Lower-right tapered open circular arc */}
        <path
          d="M20.5 67.5C27.5 80.5 41.5 89 56.5 87.8C71.5 86.5 83.2 74.5 85 59.5C85.6 54.4 85 49.4 83.4 44.8C86.8 52.5 86.6 62 82.8 70.2C76.2 84.4 60.5 92.2 44.8 89.2C34 87.2 25 80 20.5 67.5Z"
          fill={c.bottomArc}
        />
        {/* Leaf tucked on left side */}
        <path
          d="M39.5 78.6C27.2 72.4 19.6 58.2 21.4 42.5C22.2 35.6 24.6 29.8 27.8 25.6C27.4 33.8 31 41.4 34.8 48.6C37.6 54 38.6 62.6 36.2 69.2C37 73.2 38.4 76.2 39.5 78.6Z"
          fill={c.leaf}
          fillOpacity={variant === 'mono' ? 0.85 : 1}
        />
        {/* Leaf central midrib vein */}
        <path
          d="M28.2 29.8C26.2 43.2 29.6 58 37.8 74.8"
          stroke={c.leafVein}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        {/* Delicate lateral veins */}
        <path
          d="M27.6 49.5C25.6 47.4 24.2 44.8 23.6 42M29.4 58.5C26.8 56.6 24.9 54.2 23.8 51.4M32.2 66.2C29.8 64.8 27.8 62.8 26.6 60.2"
          stroke={c.leafVein}
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        {/* Bottle outline silhouette on right side */}
        <path
          d="M62.4 27.2H72.8M63.4 30.8H71.6M64.2 30.8V35.2C64.2 38.8 75.5 42 78.2 50.5C80.6 58.2 78.4 67.8 73.5 74.8"
          stroke={c.bottle}
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect
          x="62.2"
          y="24.2"
          width="10.8"
          height="3.2"
          rx="1"
          fill={c.bottle}
        />
        {/* Serif S monogram */}
        <path
          d="M66.2 19.4L64.8 31.6H62.6C61.6 24.5 57.6 19.6 50.8 19.6C44.8 19.6 40.8 23.2 40.8 28.2C40.8 33.4 45.2 36.4 53.6 39.8C64.2 44.2 69.6 49.4 69.6 58.6C69.6 69.2 61.2 77.6 48.2 77.6C42.2 77.6 36.8 75.8 33.2 73.2L34.4 59.8H36.6C37.8 68.4 42.6 74.4 50.2 74.4C56.8 74.4 61.2 70.2 61.2 64.2C61.2 58.2 56.8 54.8 48.4 51.4C38.4 47.4 33.2 42.4 33.2 33.6C33.2 23.6 41.2 16.4 52.8 16.4C58.2 16.4 62.6 17.6 66.2 19.4Z"
          fill={c.s}
        />
      </g>
    </svg>
  );
}

export function Logo({
  variant = 'white-on-green',
  layout = 'horizontal',
  className = '',
}: LogoMarkProps) {
  const c = PALETTE[variant];

  if (layout === 'mark') {
    return <LogoEmblem variant={variant} className={className || 'h-11 w-11'} />;
  }

  if (layout === 'stacked') {
    return (
      <div
        className={`inline-flex flex-col items-center gap-2 text-center select-none ${className}`}
      >
        <LogoEmblem variant={variant} className="h-16 w-16 md:h-20 md:w-20" />
        <div className="flex flex-col items-center leading-none">
          <span
            className="font-sans text-xl font-semibold tracking-[0.18em] md:text-2xl"
            style={{ color: c.wordmark }}
          >
            SHRIVANA
          </span>
          <span className="mt-1.5 flex items-center gap-2">
            <span className="h-px w-4" style={{ backgroundColor: c.rule }} />
            <span
              className="font-sans text-[10px] font-medium tracking-[0.26em] uppercase"
              style={{ color: c.tagline }}
            >
              Eco Packaging
            </span>
            <span className="h-px w-4" style={{ backgroundColor: c.rule }} />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <LogoEmblem variant={variant} className="h-9 w-9 shrink-0 md:h-10 md:w-10" />
      <div className="flex flex-col leading-none">
        <span
          className="font-sans text-[15px] font-semibold tracking-[0.2em] md:text-[17px]"
          style={{ color: c.wordmark }}
        >
          SHRIVANA
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span className="h-px w-2.5" style={{ backgroundColor: c.rule }} />
          <span
            className="font-sans text-[8px] font-medium tracking-[0.24em] uppercase md:text-[9px]"
            style={{ color: c.tagline }}
          >
            Eco Packaging
          </span>
          <span className="h-px w-2.5" style={{ backgroundColor: c.rule }} />
        </span>
      </div>
    </div>
  );
}

/**
 * Slowly rotating circular seal echoing the circular logo lockup.
 */
export function CircularBadge({
  text = 'SHRIVANA • ECO PACKAGING • ',
  tone = 'light',
  size = 112,
  className = '',
}: {
  text?: string;
  tone?: 'light' | 'dark' | 'brass';
  size?: number;
  className?: string;
}) {
  const strokeColor =
    tone === 'dark' ? '#0F2A1B' : tone === 'brass' ? '#C6A15B' : '#F7F3EA';
  const id = `badge-path-${tone}-${size}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full animate-[spin_22s_linear_infinite] motion-reduce:animate-none"
      >
        <defs>
          <path
            id={id}
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.24"
          strokeWidth="0.8"
        />
        <circle
          cx="60"
          cy="60"
          r="30"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
        <text
          fill={strokeColor}
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="3.05"
          className="font-sans uppercase"
        >
          <textPath href={`#${id}`} startOffset="0%">
            {text.repeat(2).slice(0, 52)}
          </textPath>
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <LogoEmblem
          variant={tone === 'dark' ? 'full-color' : 'white-on-green'}
          className="h-[36%] w-[36%]"
        />
      </div>
    </div>
  );
}
