/**
 * Download Arrow Icon - Category A
 * Translate Y downward animation
 * Performance: 60fps | Duration: 600ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface DownloadArrowProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function DownloadArrow({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 3,
  duration = 0.6,
  autoPlay = false,
  onClick,
}: DownloadArrowProps) {
  const arrowRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!arrowRef.current) return;

    gsap.fromTo(
      arrowRef.current,
      { y: -10, opacity: 0.5 },
      {
        y: 0,
        opacity: 1,
        duration,
        ease: EASING_PRESETS.natural,
      }
    );

    onClick?.();
  };

  const handleClick = () => {
    animate();
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="button"
      aria-label="Download"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="download-arrow"
    >
      <g ref={arrowRef}>
        {/* Arrow shaft */}
        <line
          x1="24"
          y1="10"
          x2="24"
          y2="36"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        
        {/* Arrow head */}
        <polyline
          points="16,28 24,36 32,28"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Base line */}
        <line
          x1="12"
          y1="40"
          x2="36"
          y2="40"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
