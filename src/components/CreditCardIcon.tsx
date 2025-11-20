/**
 * Credit Card Icon - E-commerce Category
 * Card swipe animation
 * Performance: 60fps | Duration: 600ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface CreditCardIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function CreditCardIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 2,
  duration = 0.6,
  onClick,
}: CreditCardIconProps) {
  const cardRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!cardRef.current) return;

    gsap.fromTo(
      cardRef.current,
      { x: -20, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration,
        ease: 'power2.out',
      }
    );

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
      aria-label="Credit card payment"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="credit-card-icon"
    >
      <g ref={cardRef}>
        {/* Card */}
        <rect
          x="6"
          y="14"
          width="36"
          height="20"
          rx="2"
          stroke={color}
          strokeWidth={strokeWidth}
        />
        
        {/* Magnetic stripe */}
        <rect x="6" y="20" width="36" height="4" fill={color} opacity="0.3" />
        
        {/* Chip */}
        <rect x="10" y="26" width="6" height="5" rx="1" stroke={color} strokeWidth="1.5" />
        
        {/* Numbers */}
        <line x1="20" y1="28" x2="26" y2="28" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="28" x2="34" y2="28" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
