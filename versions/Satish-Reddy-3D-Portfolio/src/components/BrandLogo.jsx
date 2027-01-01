import { useId } from 'react';

const SIZE_MAP = {
  sm: {
    svg: 'h-8 w-8',
    title: 'text-xs sm:text-sm',
    subtitle: 'text-[9px]',
    gap: 'gap-2.5',
  },
  md: {
    svg: 'h-10 w-10',
    title: 'text-sm sm:text-base',
    subtitle: 'text-[10px]',
    gap: 'gap-3',
  },
  lg: {
    svg: 'h-16 w-16',
    title: 'text-lg sm:text-xl',
    subtitle: 'text-xs',
    gap: 'gap-4',
  },
};

/**
 * Custom geometric SR isometric prism logo with optional wordmark.
 */
export default function BrandLogo({
  showWordmark = true,
  size = 'md',
  animated = false,
  className = '',
  wordmarkClassName = '',
}) {
  const uid = useId().replace(/:/g, '');
  const strokeGradId = `sr-prism-stroke-${uid}`;
  const facetTopId = `sr-facet-top-${uid}`;
  const facetLeftId = `sr-facet-left-${uid}`;
  const facetRightId = `sr-facet-right-${uid}`;
  const tokens = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      className={`group inline-flex items-center select-none ${tokens.gap} ${className}`}
    >
      <div
        className={`relative flex items-center justify-center perspective-1200 ${tokens.svg}`}
      >
        {/* Ambient prism aura */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl opacity-40 blur-md transition-opacity duration-300 group-hover:opacity-85"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, var(--accent), var(--accent-2) 65%, transparent 85%)',
          }}
        />

        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={`relative h-full w-full preserve-3d transition-transform duration-500 ease-out group-hover:scale-105 ${
            animated ? 'animate-prism-spin' : ''
          }`}
        >
          <defs>
            <linearGradient
              id={strokeGradId}
              x1="6"
              y1="6"
              x2="58"
              y2="58"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--accent, #22d3ee)">
                <animate
                  attributeName="stop-color"
                  values="var(--accent, #22d3ee);var(--accent-2, #8b5cf6);var(--accent-3, #f59e0b);var(--accent, #22d3ee)"
                  dur="6s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="50%" stopColor="var(--accent-2, #8b5cf6)">
                <animate
                  attributeName="stop-color"
                  values="var(--accent-2, #8b5cf6);var(--accent-3, #f59e0b);var(--accent, #22d3ee);var(--accent-2, #8b5cf6)"
                  dur="6s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="100%" stopColor="var(--accent-3, #f59e0b)">
                <animate
                  attributeName="stop-color"
                  values="var(--accent-3, #f59e0b);var(--accent, #22d3ee);var(--accent-2, #8b5cf6);var(--accent-3, #f59e0b)"
                  dur="6s"
                  repeatCount="indefinite"
                />
              </stop>
            </linearGradient>

            <linearGradient id={facetTopId} x1="12" y1="8" x2="52" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accent, #22d3ee)" stopOpacity="0.26" />
              <stop offset="100%" stopColor="var(--accent-2, #8b5cf6)" stopOpacity="0.08" />
            </linearGradient>

            <linearGradient id={facetLeftId} x1="10" y1="20" x2="32" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accent-2, #8b5cf6)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#05070d" stopOpacity="0.7" />
            </linearGradient>

            <linearGradient id={facetRightId} x1="32" y1="28" x2="54" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accent-3, #f59e0b)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#05070d" stopOpacity="0.78" />
            </linearGradient>
          </defs>

          {/* Outer Isometric Prism Facets */}
          <polygon
            points="32,6 54,19 32,32 10,19"
            fill={`url(#${facetTopId})`}
            className="transition-opacity duration-300 group-hover:opacity-100 opacity-85"
          />
          <polygon
            points="10,19 32,32 32,58 10,45"
            fill={`url(#${facetLeftId})`}
            className="transition-opacity duration-300 group-hover:opacity-100 opacity-80"
          />
          <polygon
            points="54,19 54,45 32,58 32,32"
            fill={`url(#${facetRightId})`}
            className="transition-opacity duration-300 group-hover:opacity-100 opacity-80"
          />

          {/* Isometric Structural Wireframe Ribs (hover accent shift) */}
          <path
            d="M10 19 L32 32 L54 19 M32 32 L32 58"
            stroke="rgba(248,250,252,0.22)"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300 group-hover:stroke-white/50"
          />

          {/* Outer Isometric Hexagon Frame */}
          <polygon
            points="32,6 54,19 54,45 32,58 10,45 10,19"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="2.4"
            strokeLinejoin="round"
            fill="rgba(5, 7, 13, 0.32)"
          />

          {/* Geometric S Monogram */}
          <path
            d="M20.5 24.5 H28.5 C30.8 24.5 32.2 25.8 32.2 27.9 C32.2 30 30.8 31.3 28.5 31.3 H23.8 C21.6 31.3 20.2 32.7 20.2 34.8 C20.2 37 21.8 38.5 24.3 38.5 H31.5"
            stroke="#f8fafc"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 origin-center group-hover:-translate-x-[0.8px]"
          />

          {/* Geometric R Monogram */}
          <path
            d="M35.5 38.5 V24.5 H41.5 C43.8 24.5 45.3 25.9 45.3 28.1 C45.3 30.3 43.8 31.6 41.5 31.6 H35.5 M40.4 31.7 L45.5 38.5"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 origin-center group-hover:translate-x-[0.8px]"
          />
        </svg>
      </div>

      {showWordmark && (
        <div className={`flex flex-col leading-none ${wordmarkClassName}`}>
          <span
            className={`font-display font-bold tracking-[0.14em] text-[#f8fafc] uppercase transition-colors duration-300 group-hover:text-white ${tokens.title}`}
          >
            SATISH REDDY
          </span>
          <span
            className={`mt-1 font-mono tracking-[0.22em] text-slate-400 uppercase transition-colors duration-300 group-hover:text-[var(--accent)] ${tokens.subtitle}`}
          >
            CREATIVE 3D ENGINEER
          </span>
        </div>
      )}
    </div>
  );
}
