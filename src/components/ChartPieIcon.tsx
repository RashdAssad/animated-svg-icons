/**
 * Pie Chart Icon - SaaS Library (Step 3)
 * Segments appear with rotation animation
 * Performance: 60fps | Duration: 1000ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface ChartPieIconProps {
  size?: number;
  colors?: string[];
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function ChartPieIcon({
  size = 48,
  colors = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444'],
  strokeWidth = 2,
  duration = 1.0,
  autoPlay = true,
  onClick,
}: ChartPieIconProps) {
  const segmentsRef = useRef<(SVGPathElement | null)[]>([]);

  const animate = () => {
    const segments = segmentsRef.current.filter(Boolean);

    // Set initial state
    gsap.set(segments, { scale: 0, opacity: 0, transformOrigin: 'center' });

    // Animate segments appearing with stagger
    gsap.to(segments, {
      scale: 1,
      opacity: 1,
      duration: duration / 2,
      stagger: 0.15,
      ease: 'back.out(1.7)',
    });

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
      aria-label="Pie chart"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="chart-pie-icon"
    >
      {/* Circle outline */}
      <circle cx="24" cy="24" r="16" stroke="#cbd5e1" strokeWidth={strokeWidth} opacity="0.3" />

      {/* Segment 1 (40% - blue) */}
      <path
        ref={(el) => (segmentsRef.current[0] = el)}
        d="M24 8 A16 16 0 0 1 38.3 18.9 L24 24 Z"
        fill={colors[0]}
        opacity="0.8"
      />

      {/* Segment 2 (30% - green) */}
      <path
        ref={(el) => (segmentsRef.current[1] = el)}
        d="M38.3 18.9 A16 16 0 0 1 35.3 33.7 L24 24 Z"
        fill={colors[1]}
        opacity="0.8"
      />

      {/* Segment 3 (20% - orange) */}
      <path
        ref={(el) => (segmentsRef.current[2] = el)}
        d="M35.3 33.7 A16 16 0 0 1 14.3 36.6 L24 24 Z"
        fill={colors[2]}
        opacity="0.8"
      />

      {/* Segment 4 (10% - red) */}
      <path
        ref={(el) => (segmentsRef.current[3] = el)}
        d="M14.3 36.6 A16 16 0 0 1 24 8 L24 24 Z"
        fill={colors[3]}
        opacity="0.8"
      />
    </svg>
  );
}
