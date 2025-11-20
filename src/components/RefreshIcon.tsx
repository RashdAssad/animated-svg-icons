/**
 * Refresh/Sync Icon - Category A
 * 360° rotation animation
 * Performance: 60fps | Duration: 700ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface RefreshIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function RefreshIcon({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 3,
  duration = 0.7,
  onClick,
}: RefreshIconProps) {
  const iconRef = useRef<SVGGElement>(null);

  const refresh = () => {
    if (!iconRef.current) return;

    gsap.to(iconRef.current, {
      rotation: '+=360',
      duration,
      ease: EASING_PRESETS.smooth,
      transformOrigin: 'center center',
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
      aria-label="Refresh"
      onClick={refresh}
      style={{ cursor: 'pointer' }}
      data-testid="refresh-icon"
    >
      <g ref={iconRef} style={{ transformOrigin: '24px 24px' }}>
        {/* Circular arrow path */}
        <path
          d="M42 24C42 33.9411 33.9411 42 24 42C14.0589 42 6 33.9411 6 24C6 14.0589 14.0589 6 24 6C28.8 6 33.12 8.04 36.24 11.4"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        
        {/* Arrow head */}
        <polyline
          points="42,14 36,11 33,17"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
