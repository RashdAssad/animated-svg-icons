/**
 * Circular Reveal Icon - Gallery Implementation (Step 4)
 * Inspired by HoverEffectIdeas - clip-path circular reveal
 * Performance: 60fps | Duration: 600ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface CircularRevealIconProps {
  size?: number;
  primaryColor?: string;
  revealColor?: string;
  duration?: number;
}

export function CircularRevealIcon({
  size = 48,
  primaryColor = '#3b82f6',
  revealColor = '#22c55e',
  duration = 0.6,
}: CircularRevealIconProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const maskCircleRef = useRef<SVGCircleElement>(null);
  const revealGroupRef = useRef<SVGGElement>(null);

  const toggle = () => {
    const newState = !isRevealed;
    setIsRevealed(newState);

    if (newState) {
      // Expand circular reveal
      gsap.to(maskCircleRef.current, {
        attr: { r: 50 },
        duration,
        ease: 'power2.out',
      });
    } else {
      // Contract circular reveal
      gsap.to(maskCircleRef.current, {
        attr: { r: 0 },
        duration,
        ease: 'power2.in',
      });
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="button"
      aria-label="Circular reveal"
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="circular-reveal-icon"
    >
      <defs>
        <mask id="circularMask">
          <rect x="0" y="0" width="48" height="48" fill="black" />
          <circle
            ref={maskCircleRef}
            cx="24"
            cy="24"
            r="0"
            fill="white"
          />
        </mask>
      </defs>

      {/* Base icon (heart) */}
      <path
        d="M24 42L21.55 39.77C13.4 32.36 8 27.4 8 21.5C8 16.54 11.84 12.7 16.8 12.7C19.66 12.7 22.42 14.04 24 16.09C25.58 14.04 28.34 12.7 31.2 12.7C36.16 12.7 40 16.54 40 21.5C40 27.4 34.6 32.36 26.45 39.77L24 42Z"
        fill={primaryColor}
        opacity="0.3"
        stroke={primaryColor}
        strokeWidth="2"
      />

      {/* Revealed icon (same heart, different color, masked) */}
      <g ref={revealGroupRef} mask="url(#circularMask)">
        <path
          d="M24 42L21.55 39.77C13.4 32.36 8 27.4 8 21.5C8 16.54 11.84 12.7 16.8 12.7C19.66 12.7 22.42 14.04 24 16.09C25.58 14.04 28.34 12.7 31.2 12.7C36.16 12.7 40 16.54 40 21.5C40 27.4 34.6 32.36 26.45 39.77L24 42Z"
          fill={revealColor}
          stroke={revealColor}
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
