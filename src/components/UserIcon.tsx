/**
 * User Profile Icon - SaaS Library (Step 3)
 * Avatar with fade + scale animation
 * Performance: 60fps | Duration: 500ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface UserIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function UserIcon({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 2,
  duration = 0.5,
  onClick,
}: UserIconProps) {
  const iconRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!iconRef.current) return;

    gsap.fromTo(
      iconRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration,
        ease: EASING_PRESETS.bounceMild,
      }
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
      role="img"
      aria-label="User profile"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="user-icon"
    >
      <g ref={iconRef}>
        {/* Head */}
        <circle cx="24" cy="16" r="8" stroke={color} strokeWidth={strokeWidth} />
        
        {/* Body */}
        <path
          d="M10 38C10 32 14 28 24 28C34 28 38 32 38 38"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
