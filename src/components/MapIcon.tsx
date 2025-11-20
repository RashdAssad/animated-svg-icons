/**
 * Map Icon - Navigation Category
 * Folded map with unfold animation
 * Performance: 60fps | Duration: 700ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface MapIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function MapIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 2,
  duration = 0.7,
  onClick,
}: MapIconProps) {
  const foldsRef = useRef<(SVGPathElement | null)[]>([]);

  const animate = () => {
    const folds = foldsRef.current.filter(Boolean);

    // Unfold animation
    folds.forEach((fold, i) => {
      gsap.fromTo(
        fold,
        { scaleX: 0.3, opacity: 0.5 },
        {
          scaleX: 1,
          opacity: 1,
          duration,
          delay: i * 0.15,
          ease: 'power2.out',
          transformOrigin: 'left center',
        }
      );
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
      aria-label="Map"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="map-icon"
    >
      {/* Map sections */}
      <path
        ref={(el) => (foldsRef.current[0] = el)}
        d="M8 10V38L16 34V6L8 10Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill={color}
        fillOpacity="0.1"
      />
      <path
        ref={(el) => (foldsRef.current[1] = el)}
        d="M16 6V34L28 38V10L16 6Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill={color}
        fillOpacity="0.2"
      />
      <path
        ref={(el) => (foldsRef.current[2] = el)}
        d="M28 10V38L40 34V6L28 10Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill={color}
        fillOpacity="0.15"
      />

      {/* Road lines */}
      <path d="M20 16L24 20L20 24" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    </svg>
  );
}
