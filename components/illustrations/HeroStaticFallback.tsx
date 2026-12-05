'use client';

import { useId } from 'react';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';

export interface HeroStaticFallbackProps {
  className?: string;
}

export function HeroStaticFallback({ className }: HeroStaticFallbackProps) {
  const dict = useT();
  const uid = useId().replace(/:/g, '');
  const titleId = `${uid}-hero-static-title`;
  const descId = `${uid}-hero-static-desc`;

  return (
    <div
      className={cn(
        'relative flex h-full w-full items-center justify-center p-4',
        className,
      )}
    >
      <svg
        viewBox="0 0 420 420"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        className="h-auto w-full max-w-[360px] drop-shadow-[0_24px_48px_rgba(29,111,216,0.22)]"
      >
        <title id={titleId}>{dict.illustrations.heroStaticTitle}</title>
        <desc id={descId}>{dict.illustrations.heroStaticDesc}</desc>

        <defs>
          <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#1D6FD8" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#15AFA8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#EAF2FF" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`${uid}-dropGlass`} x1="25%" y1="10%" x2="80%" y2="92%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="32%" stopColor="#93C5FD" stopOpacity="0.72" />
            <stop offset="72%" stopColor="#1D6FD8" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#0E2A5C" stopOpacity="0.88" />
          </linearGradient>

          <linearGradient id={`${uid}-dropRim`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#15AFA8" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id={`${uid}-tealCross`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#7CE8E2" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#15AFA8" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0E7C7B" stopOpacity="0.96" />
          </linearGradient>

          <linearGradient id={`${uid}-glassRing`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Ambient glow backdrop */}
        <circle cx="210" cy="212" r="185" fill={`url(#${uid}-aura)`} />

        {/* Orbital glass rings */}
        <ellipse
          cx="210"
          cy="220"
          rx="148"
          ry="58"
          transform="rotate(-16 210 220)"
          fill="none"
          stroke={`url(#${uid}-glassRing)`}
          strokeWidth="2.5"
        />
        <ellipse
          cx="210"
          cy="214"
          rx="126"
          ry="126"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        {/* Floating glossy glass drop */}
        <path
          d="M210 58 C210 58 112 178 112 254 C112 310 156 352 210 352 C264 352 308 310 308 254 C308 178 210 58 210 58 Z"
          fill={`url(#${uid}-dropGlass)`}
          stroke={`url(#${uid}-dropRim)`}
          strokeWidth="3"
        />

        {/* Internal refraction arc */}
        <path
          d="M150 224 C142 268 164 316 205 326"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <ellipse
          cx="182"
          cy="148"
          rx="14"
          ry="34"
          transform="rotate(24 182 148)"
          fill="#FFFFFF"
          fillOpacity="0.52"
        />

        {/* Glass medical care cross */}
        <g transform="translate(226 178)">
          <rect
            x="0"
            y="0"
            width="104"
            height="104"
            rx="28"
            fill="#FFFFFF"
            fillOpacity="0.72"
            stroke="#FFFFFF"
            strokeOpacity="0.88"
            strokeWidth="2"
          />
          <rect
            x="40"
            y="22"
            width="24"
            height="60"
            rx="10"
            fill={`url(#${uid}-tealCross)`}
          />
          <rect
            x="22"
            y="40"
            width="60"
            height="24"
            rx="10"
            fill={`url(#${uid}-tealCross)`}
          />
          <circle cx="28" cy="24" r="5" fill="#FFFFFF" fillOpacity="0.8" />
        </g>

        {/* Accent floating glass spheres */}
        <circle
          cx="104"
          cy="144"
          r="14"
          fill="#7DD3FC"
          fillOpacity="0.55"
          stroke="#FFFFFF"
          strokeOpacity="0.8"
          strokeWidth="2"
        />
        <circle
          cx="326"
          cy="120"
          r="10"
          fill="#15AFA8"
          fillOpacity="0.55"
          stroke="#FFFFFF"
          strokeOpacity="0.8"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export default HeroStaticFallback;
