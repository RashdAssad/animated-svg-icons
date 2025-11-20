/**
 * Bar Chart Icon - SaaS Library (Step 3)
 * Bars grow from bottom with stagger
 * Performance: 60fps | Duration: 1200ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface ChartBarIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function ChartBarIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 2,
  duration = 1.2,
  autoPlay = true,
  onClick,
}: ChartBarIconProps) {
  const barsRef = useRef<(SVGRectElement | null)[]>([]);

  const animate = () => {
    const bars = barsRef.current.filter(Boolean);

    // Set initial state (height 0)
    gsap.set(bars, { scaleY: 0, transformOrigin: 'bottom' });

    // Animate bars growing from bottom
    gsap.to(bars, {
      scaleY: 1,
      duration: duration,
      stagger: 0.15,
      ease: 'power2.out',
    });

    onClick?.();
  };

  useEffect(() => {
    if (autoPlay) {
      // Delay initial animation slightly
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
      aria-label="Bar chart"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="chart-bar-icon"
    >
      {/* Bar 1 (shortest) */}
      <rect
        ref={(el) => (barsRef.current[0] = el)}
        x="8"
        y="28"
        width="6"
        height="12"
        rx="1"
        fill={color}
        opacity="0.7"
      />
      
      {/* Bar 2 */}
      <rect
        ref={(el) => (barsRef.current[1] = el)}
        x="16"
        y="20"
        width="6"
        height="20"
        rx="1"
        fill={color}
        opacity="0.8"
      />
      
      {/* Bar 3 (tallest) */}
      <rect
        ref={(el) => (barsRef.current[2] = el)}
        x="24"
        y="12"
        width="6"
        height="28"
        rx="1"
        fill={color}
      />
      
      {/* Bar 4 */}
      <rect
        ref={(el) => (barsRef.current[3] = el)}
        x="32"
        y="18"
        width="6"
        height="22"
        rx="1"
        fill={color}
        opacity="0.85"
      />

      {/* Axis lines */}
      <line
        x1="6"
        y1="40"
        x2="42"
        y2="40"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity="0.3"
      />
      <line
        x1="6"
        y1="10"
        x2="6"
        y2="40"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
}
