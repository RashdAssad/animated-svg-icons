/**
 * Navigation Arrow Icon - Navigation Category
 * Directional arrow with pulse
 * Performance: 60fps | Duration: 800ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface NavigationArrowIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  onClick?: () => void;
}

export function NavigationArrowIcon({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 3,
  duration = 0.8,
  direction = 'right',
  onClick,
}: NavigationArrowIconProps) {
  const arrowRef = useRef<SVGGElement>(null);

  const rotations = {
    up: 0,
    right: 90,
    down: 180,
    left: 270,
  };

  const animate = () => {
    const tl = gsap.timeline();

    // Pulse
    tl.to(arrowRef.current, {
      scale: 1.2,
      duration: duration / 3,
      ease: 'power2.out',
    });

    tl.to(arrowRef.current, {
      scale: 1,
      duration: duration / 3,
      ease: 'power2.in',
    });

    // Move in direction
    const movements = {
      up: { y: -8 },
      down: { y: 8 },
      left: { x: -8 },
      right: { x: 8 },
    };

    tl.to(
      arrowRef.current,
      {
        ...movements[direction],
        yoyo: true,
        repeat: 1,
        duration: duration / 4,
        ease: 'power2.inOut',
      },
      0
    );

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
      aria-label={`Navigate ${direction}`}
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="navigation-arrow-icon"
    >
      <circle cx="24" cy="24" r="20" stroke={color} strokeWidth="2" opacity="0.2" />
      
      <g
        ref={arrowRef}
        style={{
          transformOrigin: '24px 24px',
          transform: `rotate(${rotations[direction]}deg)`,
        }}
      >
        {/* Arrow */}
        <path
          d="M16 24L32 24"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <polyline
          points="26,18 32,24 26,30"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
