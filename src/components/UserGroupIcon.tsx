/**
 * User Group/Team Icon - SaaS Library (Step 3)
 * Multiple avatars appear sequentially
 * Performance: 60fps | Duration: 900ms
 */

import { useEffect, useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface UserGroupIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function UserGroupIcon({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 2,
  duration = 0.9,
  autoPlay = true,
  onClick,
}: UserGroupIconProps) {
  const usersRef = useRef<(SVGGElement | null)[]>([]);

  const animate = () => {
    const users = usersRef.current.filter(Boolean);

    // Set initial state
    gsap.set(users, { scale: 0, opacity: 0 });

    // Animate users appearing with stagger
    gsap.to(users, {
      scale: 1,
      opacity: 1,
      duration: duration / 3,
      stagger: 0.15,
      ease: EASING_PRESETS.bounceMild,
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
      aria-label="User group"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="user-group-icon"
    >
      {/* Back left user */}
      <g ref={(el) => (usersRef.current[0] = el)} opacity="0.6">
        <circle cx="14" cy="14" r="5" stroke={color} strokeWidth={strokeWidth} />
        <path d="M6 30C6 26 9 24 14 24C19 24 22 26 22 30" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      </g>

      {/* Back right user */}
      <g ref={(el) => (usersRef.current[1] = el)} opacity="0.6">
        <circle cx="34" cy="14" r="5" stroke={color} strokeWidth={strokeWidth} />
        <path d="M26 30C26 26 29 24 34 24C39 24 42 26 42 30" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      </g>

      {/* Front center user (larger) */}
      <g ref={(el) => (usersRef.current[2] = el)}>
        <circle cx="24" cy="20" r="6" stroke={color} strokeWidth={strokeWidth} />
        <path d="M12 38C12 33 16 30 24 30C32 30 36 33 36 38" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      </g>
    </svg>
  );
}
