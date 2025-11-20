/**
 * Settings Dashboard Icon - SaaS Library (Step 3)
 * Gear with rotation animation
 * Performance: 60fps | Duration: 1000ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface SettingsIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function SettingsIcon({
  size = 48,
  color = '#64748b',
  strokeWidth = 2,
  duration = 1.0,
  onClick,
}: SettingsIconProps) {
  const gearRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!gearRef.current) return;

    gsap.to(gearRef.current, {
      rotation: 360,
      duration,
      ease: EASING_PRESETS.smooth,
      transformOrigin: 'center center',
    });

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
      aria-label="Settings"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="settings-icon"
    >
      <g ref={gearRef} style={{ transformOrigin: '24px 24px' }}>
        {/* Gear outer shape */}
        <path
          d="M24 8L26.5 13L32 14L28 18L29 24L24 21.5L19 24L20 18L16 14L21.5 13L24 8Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        
        {/* Additional gear teeth */}
        <path
          d="M24 32L21.5 35L16 34L20 30L19 24M24 32L26.5 35L32 34L28 30L29 24M8 24L13 26.5L14 32L18 28L24 29M40 24L35 26.5L34 32L30 28L24 29M8 24L13 21.5L14 16L18 20L24 19M40 24L35 21.5L34 16L30 20L24 19"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Center circle */}
        <circle cx="24" cy="24" r="4" stroke={color} strokeWidth={strokeWidth} />
      </g>
    </svg>
  );
}
