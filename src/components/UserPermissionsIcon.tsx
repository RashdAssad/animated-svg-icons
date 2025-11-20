/**
 * User Permissions Icon - SaaS Library (Step 3)
 * Shield with checkmark animation
 * Performance: 60fps | Duration: 800ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface UserPermissionsIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function UserPermissionsIcon({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 2,
  duration = 0.8,
  autoPlay = true,
  onClick,
}: UserPermissionsIconProps) {
  const shieldRef = useRef<SVGPathElement>(null);
  const checkRef = useRef<SVGPathElement>(null);

  const animate = () => {
    if (!shieldRef.current || !checkRef.current) return;

    const tl = gsap.timeline();

    // Set initial state
    gsap.set(shieldRef.current, { scale: 0, opacity: 0 });
    gsap.set(checkRef.current, { scale: 0, opacity: 0 });

    // Animate shield appearing
    tl.to(shieldRef.current, {
      scale: 1,
      opacity: 1,
      duration: duration * 0.5,
      ease: 'back.out(1.7)',
      transformOrigin: 'center',
    });

    // Then draw checkmark
    tl.to(checkRef.current, {
      scale: 1,
      opacity: 1,
      duration: duration * 0.5,
      ease: 'back.out(2)',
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
      aria-label="User permissions"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="user-permissions-icon"
    >
      {/* Shield */}
      <path
        ref={shieldRef}
        d="M24 6L10 12V22C10 30 14 36 24 42C34 36 38 30 38 22V12L24 6Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill={color}
        fillOpacity="0.1"
        style={{ transformOrigin: '24px 24px' }}
      />

      {/* Checkmark */}
      <path
        ref={checkRef}
        d="M16 24L22 30L32 18"
        stroke={color}
        strokeWidth={strokeWidth + 1}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transformOrigin: '24px 24px' }}
      />
    </svg>
  );
}
