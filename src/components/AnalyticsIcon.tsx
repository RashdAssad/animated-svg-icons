/**
 * Analytics Dashboard Icon - SaaS Library (Step 3)
 * Combined chart elements with coordinated animation
 * Performance: 60fps | Duration: 1200ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface AnalyticsIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function AnalyticsIcon({
  size = 48,
  color = '#06b6d4',
  strokeWidth = 2,
  duration = 1.2,
  autoPlay = true,
  onClick,
}: AnalyticsIconProps) {
  const elementsRef = useRef<(SVGElement | null)[]>([]);

  const animate = () => {
    const elements = elementsRef.current.filter(Boolean);

    // Set initial state
    gsap.set(elements, { scale: 0, opacity: 0 });

    // Animate all elements appearing with stagger
    gsap.to(elements, {
      scale: 1,
      opacity: 1,
      duration: duration / 3,
      stagger: 0.1,
      ease: 'back.out(1.7)',
      transformOrigin: 'center',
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
      aria-label="Analytics"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="analytics-icon"
    >
      {/* Mini bar chart */}
      <g ref={(el) => (elementsRef.current[0] = el)} style={{ transformOrigin: '12px 32px' }}>
        <rect x="8" y="28" width="3" height="8" rx="1" fill={color} opacity="0.7" />
        <rect x="12" y="24" width="3" height="12" rx="1" fill={color} opacity="0.8" />
        <rect x="16" y="20" width="3" height="16" rx="1" fill={color} />
      </g>

      {/* Mini pie chart */}
      <g ref={(el) => (elementsRef.current[1] = el)} style={{ transformOrigin: '36px 32px' }}>
        <circle cx="36" cy="32" r="6" stroke={color} strokeWidth="2" opacity="0.3" />
        <path d="M36 26 A6 6 0 0 1 42 32 L36 32 Z" fill={color} opacity="0.7" />
        <path d="M42 32 A6 6 0 0 1 36 38 L36 32 Z" fill={color} opacity="0.5" />
      </g>

      {/* Trending line */}
      <g ref={(el) => (elementsRef.current[2] = el)} style={{ transformOrigin: '24px 12px' }}>
        <polyline points="12,16 18,14 24,10 30,12 36,8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="14" r="2" fill={color} />
        <circle cx="24" cy="10" r="2" fill={color} />
        <circle cx="30" cy="12" r="2" fill={color} />
      </g>

      {/* Frame/container */}
      <rect x="4" y="4" width="40" height="40" rx="2" stroke={color} strokeWidth={strokeWidth} opacity="0.3" />
    </svg>
  );
}
