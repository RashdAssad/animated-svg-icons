/**
 * Location Pin Icon - Navigation Category
 * Map pin with bounce animation
 * Performance: 60fps | Duration: 600ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface LocationPinIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function LocationPinIcon({
  size = 48,
  color = '#ef4444',
  strokeWidth = 2,
  duration = 0.6,
  onClick,
}: LocationPinIconProps) {
  const pinRef = useRef<SVGGElement>(null);

  const animate = () => {
    // Drop and bounce
    gsap.fromTo(
      pinRef.current,
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration,
        ease: EASING_PRESETS.bounce,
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
      aria-label="Location pin"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="location-pin-icon"
    >
      <g ref={pinRef}>
        {/* Pin shape */}
        <path
          d="M24 6C17.3726 6 12 11.3726 12 18C12 26 24 42 24 42C24 42 36 26 36 18C36 11.3726 30.6274 6 24 6Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        
        {/* Pin center dot */}
        <circle cx="24" cy="18" r="4" fill={color} />
      </g>
    </svg>
  );
}
