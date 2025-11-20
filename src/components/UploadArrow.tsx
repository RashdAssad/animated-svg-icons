/**
 * Upload Arrow Icon - Category A
 * Translate Y upward animation
 * Performance: 60fps | Duration: 600ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface UploadArrowProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function UploadArrow({
  size = 48,
  color = '#22c55e',
  strokeWidth = 3,
  duration = 0.6,
  autoPlay = false,
  onClick,
}: UploadArrowProps) {
  const arrowRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!arrowRef.current) return;

    gsap.fromTo(
      arrowRef.current,
      { y: 10, opacity: 0.5 },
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
      aria-label="Upload"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="upload-arrow"
    >
      <g ref={arrowRef}>
        {/* Arrow shaft */}
        <line
          x1="24"
          y1="38"
          x2="24"
          y2="12"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        
        {/* Arrow head */}
        <polyline
          points="16,20 24,12 32,20"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Base line */}
        <line
          x1="12"
          y1="38"
          x2="36"
          y2="38"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
