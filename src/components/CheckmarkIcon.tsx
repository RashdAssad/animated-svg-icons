/**
 * Checkmark Icon - Category A
 * Simple stroke-draw animation for success states
 * Performance: 60fps | Duration: 600ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface CheckmarkIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onComplete?: () => void;
}

export function CheckmarkIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 4,
  duration = 0.6,
  autoPlay = true,
  onComplete,
}: CheckmarkIconProps) {
  const pathRef = useRef<SVGPathElement>(null);

  const animate = () => {
    if (!pathRef.current) return;

    const path = pathRef.current;
    const length = path.getTotalLength();

    // Set up the stroke dash
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    // Animate the stroke
    gsap.to(path, {
      strokeDashoffset: 0,
      duration,
      ease: 'power2.out',
      onComplete: () => {
        onComplete?.();
      },
    });
  };

  useEffect(() => {
    if (autoPlay) {
      animate();
    }
  }, [autoPlay]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Success checkmark"
      data-testid="checkmark-icon"
    >
      <path
        ref={pathRef}
        d="M10 24 L20 34 L40 14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
