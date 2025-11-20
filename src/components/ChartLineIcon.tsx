/**
 * Line Chart Icon - SaaS Library (Step 3)
 * Path draw animation for trending data
 * Performance: 60fps | Duration: 1200ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface ChartLineIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function ChartLineIcon({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 3,
  duration = 1.2,
  autoPlay = true,
  onClick,
}: ChartLineIconProps) {
  const lineRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<(SVGCircleElement | null)[]>([]);

  const animate = () => {
    if (!lineRef.current) return;

    const line = lineRef.current;
    const dots = dotsRef.current.filter(Boolean);
    const length = line.getTotalLength();

    // Set up stroke dash for line
    gsap.set(line, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    // Hide dots initially
    gsap.set(dots, { scale: 0 });

    // Create timeline
    const tl = gsap.timeline();

    // Draw the line
    tl.to(line, {
      strokeDashoffset: 0,
      duration: duration,
      ease: 'power2.inOut',
    });

    // Animate dots appearing with stagger
    tl.to(
      dots,
      {
        scale: 1,
        duration: 0.3,
        stagger: 0.1,
        ease: 'back.out(2)',
      },
      '-=0.4'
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
      aria-label="Line chart"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="chart-line-icon"
    >
      {/* Trending line path */}
      <path
        ref={lineRef}
        d="M8 32 L16 28 L24 20 L32 24 L40 12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Data points */}
      <circle ref={(el) => (dotsRef.current[0] = el)} cx="8" cy="32" r="3" fill={color} />
      <circle ref={(el) => (dotsRef.current[1] = el)} cx="16" cy="28" r="3" fill={color} />
      <circle ref={(el) => (dotsRef.current[2] = el)} cx="24" cy="20" r="3" fill={color} />
      <circle ref={(el) => (dotsRef.current[3] = el)} cx="32" cy="24" r="3" fill={color} />
      <circle ref={(el) => (dotsRef.current[4] = el)} cx="40" cy="12" r="3" fill={color} />

      {/* Axis lines */}
      <line
        x1="6"
        y1="38"
        x2="42"
        y2="38"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.2"
      />
      <line
        x1="6"
        y1="10"
        x2="6"
        y2="38"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.2"
      />
    </svg>
  );
}
