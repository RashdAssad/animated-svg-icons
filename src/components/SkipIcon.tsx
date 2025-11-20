/**
 * Skip Forward Icon - Media Controls Category
 * Double arrow with forward motion
 * Performance: 60fps | Duration: 400ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface SkipIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  direction?: 'forward' | 'backward';
  onClick?: () => void;
}

export function SkipIcon({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 2,
  duration = 0.4,
  direction = 'forward',
  onClick,
}: SkipIconProps) {
  const arrowsRef = useRef<SVGGElement>(null);

  const animate = () => {
    const distance = direction === 'forward' ? 8 : -8;

    gsap.to(arrowsRef.current, {
      x: distance,
      yoyo: true,
      repeat: 1,
      duration: duration / 2,
      ease: 'power2.inOut',
    });

    onClick?.();
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="button"
      aria-label={`Skip ${direction}`}
      onClick={animate}
      style={{ cursor: 'pointer', transform: direction === 'backward' ? 'scaleX(-1)' : undefined }}
      data-testid="skip-icon"
    >
      <g ref={arrowsRef}>
        {/* First arrow */}
        <path d="M10 14L20 24L10 34" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Second arrow */}
        <path d="M20 14L30 24L20 34" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Bar */}
        <line x1="34" y1="14" x2="34" y2="34" stroke={color} strokeWidth={strokeWidth + 1} strokeLinecap="round" />
      </g>
    </svg>
  );
}
