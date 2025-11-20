/**
 * Growth Arrow Icon - SaaS Library (Step 3)
 * Arrow draws and moves upward
 * Performance: 60fps | Duration: 1000ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface GrowthArrowIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function GrowthArrowIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 3,
  duration = 1.0,
  autoPlay = true,
  onClick,
}: GrowthArrowIconProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const arrowRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!pathRef.current || !arrowRef.current) return;

    const path = pathRef.current;
    const arrow = arrowRef.current;
    const length = path.getTotalLength();

    // Create timeline
    const tl = gsap.timeline();

    // Set up stroke dash for path
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    // Hide arrow initially
    gsap.set(arrow, { opacity: 0, y: 10 });

    // Draw the path
    tl.to(path, {
      strokeDashoffset: 0,
      duration: duration * 0.7,
      ease: 'power2.inOut',
    });

    // Show arrow with upward motion
    tl.to(
      arrow,
      {
        opacity: 1,
        y: 0,
        duration: duration * 0.3,
        ease: 'back.out(2)',
      },
      '-=0.2'
    );

    onClick?.();
  };

  useEffect(() => {
    if (autoPlay) {
      setTimeout(animate, 200);
    }
  }, [autoPlay]);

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
      role="img"
      aria-label="Growth trend"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="growth-arrow-icon"
    >
      {/* Trending upward path */}
      <path
        ref={pathRef}
        d="M8 38 L16 32 L24 28 L32 20 L38 12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Arrow head at the end */}
      <g ref={arrowRef}>
        <polyline
          points="32,12 38,12 38,18"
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
