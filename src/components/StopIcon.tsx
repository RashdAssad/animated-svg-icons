/**
 * Stop Icon - Media Controls Category
 * Square with pulse animation
 * Performance: 60fps | Duration: 300ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface StopIconProps {
  size?: number;
  color?: string;
  duration?: number;
  onClick?: () => void;
}

export function StopIcon({
  size = 48,
  color = '#ef4444',
  duration = 0.3,
  onClick,
}: StopIconProps) {
  const squareRef = useRef<SVGRectElement>(null);

  const animate = () => {
    gsap.fromTo(
      squareRef.current,
      { scale: 1 },
      {
        scale: 0.9,
        yoyo: true,
        repeat: 1,
        duration: duration / 2,
        ease: 'power2.inOut',
        transformOrigin: 'center',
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
      role="button"
      aria-label="Stop"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="stop-icon"
    >
      <circle cx="24" cy="24" r="20" stroke={color} strokeWidth="2" opacity="0.2" />
      <rect
        ref={squareRef}
        x="14"
        y="14"
        width="20"
        height="20"
        rx="2"
        fill={color}
        style={{ transformOrigin: '24px 24px' }}
      />
    </svg>
  );
}
