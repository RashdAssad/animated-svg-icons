/**
 * Compass Icon - Navigation Category
 * Compass with rotating needle
 * Performance: 60fps | Duration: 1000ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface CompassIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function CompassIcon({
  size = 48,
  color = '#06b6d4',
  strokeWidth = 2,
  duration = 1.0,
  onClick,
}: CompassIconProps) {
  const needleRef = useRef<SVGGElement>(null);

  const animate = () => {
    // Spin needle
    gsap.to(needleRef.current, {
      rotation: '+=360',
      duration,
      ease: 'power2.inOut',
      transformOrigin: 'center',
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
      role="button"
      aria-label="Compass"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="compass-icon"
    >
      {/* Compass circle */}
      <circle cx="24" cy="24" r="18" stroke={color} strokeWidth={strokeWidth} />
      
      {/* Cardinal directions */}
      <text x="24" y="12" textAnchor="middle" fill={color} fontSize="10" fontWeight="bold">N</text>
      <text x="24" y="40" textAnchor="middle" fill={color} fontSize="8" opacity="0.6">S</text>
      <text x="38" y="27" textAnchor="middle" fill={color} fontSize="8" opacity="0.6">E</text>
      <text x="10" y="27" textAnchor="middle" fill={color} fontSize="8" opacity="0.6">W</text>

      {/* Rotating needle */}
      <g ref={needleRef} style={{ transformOrigin: '24px 24px' }}>
        <path d="M24 10L26 24L24 18L22 24Z" fill={color} opacity="0.8" />
        <path d="M24 38L22 24L24 30L26 24Z" fill={color} opacity="0.4" />
      </g>

      {/* Center dot */}
      <circle cx="24" cy="24" r="2" fill={color} />
    </svg>
  );
}
