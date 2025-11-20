/**
 * Bell Notification Icon - Category A
 * Swing animation for notification alerts
 * Performance: 60fps | Duration: 800ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface BellIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  hasNotification?: boolean;
  onClick?: () => void;
}

export function BellIcon({
  size = 48,
  color = '#000000',
  strokeWidth = 2,
  duration = 0.8,
  hasNotification = false,
  onClick,
}: BellIconProps) {
  const bellRef = useRef<SVGGElement>(null);

  const ring = () => {
    if (!bellRef.current) return;

    gsap.to(bellRef.current, {
      rotation: 15,
      yoyo: true,
      repeat: 5,
      duration: duration / 6,
      ease: EASING_PRESETS.smooth,
      transformOrigin: 'top center',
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
      aria-label="Notifications"
      onClick={ring}
      style={{ cursor: 'pointer' }}
      data-testid="bell-icon"
    >
      <g ref={bellRef} style={{ transformOrigin: '24px 10px' }}>
        {/* Bell body */}
        <path
          d="M24 8C24 8 20 8 20 12V20C20 24 16 26 16 26H32C32 26 28 24 28 20V12C28 8 24 8 24 8Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Bell bottom */}
        <path
          d="M14 26C14 26 14 28 16 30H32C34 28 34 26 34 26"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Bell clapper */}
        <path
          d="M24 30V32C24 33.1046 23.1046 34 22 34C20.8954 34 20 33.1046 20 32V30"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        
        {/* Bell top */}
        <circle cx="24" cy="8" r="2" fill={color} />
      </g>
      
      {/* Notification dot */}
      {hasNotification && (
        <circle cx="34" cy="14" r="4" fill="#ef4444" stroke="white" strokeWidth="2" />
      )}
    </svg>
  );
}
