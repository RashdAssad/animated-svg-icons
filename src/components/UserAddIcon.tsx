/**
 * Add User Icon - SaaS Library (Step 3)
 * User icon with plus sign animation
 * Performance: 60fps | Duration: 600ms
 */

import { useEffect, useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface UserAddIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function UserAddIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 2,
  duration = 0.6,
  autoPlay = true,
  onClick,
}: UserAddIconProps) {
  const userRef = useRef<SVGGElement>(null);
  const plusRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!userRef.current || !plusRef.current) return;

    const tl = gsap.timeline();

    // Set initial state
    gsap.set(userRef.current, { scale: 0.8, opacity: 0 });
    gsap.set(plusRef.current, { scale: 0, opacity: 0 });

    // Animate user appearing
    tl.to(userRef.current, {
      scale: 1,
      opacity: 1,
      duration: duration * 0.5,
      ease: EASING_PRESETS.bounceMild,
    });

    // Then animate plus appearing
    tl.to(plusRef.current, {
      scale: 1,
      opacity: 1,
      duration: duration * 0.5,
      ease: EASING_PRESETS.elasticMild,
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
      aria-label="Add user"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="user-add-icon"
    >
      {/* User icon */}
      <g ref={userRef}>
        <circle cx="20" cy="16" r="7" stroke={color} strokeWidth={strokeWidth} />
        <path d="M8 36C8 30 12 26 20 26C28 26 32 30 32 36" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      </g>

      {/* Plus sign */}
      <g ref={plusRef} style={{ transformOrigin: '36px 14px' }}>
        <circle cx="36" cy="14" r="8" fill={color} opacity="0.2" />
        <line x1="36" y1="10" x2="36" y2="18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
        <line x1="32" y1="14" x2="40" y2="14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      </g>
    </svg>
  );
}
