/**
 * 3D Hover Effect Icon - Gallery Implementation (Step 4)
 * Inspired by 3DCarousel - perspective rotation on hover
 * Performance: 60fps | Duration: 300ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface Icon3DHoverEffectProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
}

export function Icon3DHoverEffect({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 2,
  duration = 0.3,
}: Icon3DHoverEffectProps) {
  const iconRef = useRef<SVGGElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    if (!iconRef.current) return;
    setIsHovered(true);

    gsap.to(iconRef.current, {
      rotationY: 15,
      rotationX: -15,
      z: 10,
      duration,
      ease: 'power2.out',
      transformOrigin: 'center center',
    });
  };

  const handleMouseLeave = () => {
    if (!iconRef.current) return;
    setIsHovered(false);

    gsap.to(iconRef.current, {
      rotationY: 0,
      rotationX: 0,
      z: 0,
      duration,
      ease: 'power2.out',
      transformOrigin: 'center center',
    });
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="3D hover effect"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ 
        cursor: 'pointer',
        perspective: '800px',
      }}
      data-testid="icon-3d-hover"
    >
      <g
        ref={iconRef}
        style={{ 
          transformOrigin: '24px 24px',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Star icon */}
        <path
          d="M24 6L27.5 17.5L40 17.5L30 25L33.5 36.5L24 29.5L14.5 36.5L18 25L8 17.5L20.5 17.5L24 6Z"
          fill={color}
          fillOpacity={isHovered ? '0.3' : '0.2'}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        
        {/* Inner star detail */}
        <circle
          cx="24"
          cy="24"
          r="6"
          stroke={color}
          strokeWidth={strokeWidth}
          opacity={isHovered ? '1' : '0.5'}
        />
      </g>
    </svg>
  );
}
