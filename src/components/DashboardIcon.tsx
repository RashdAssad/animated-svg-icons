/**
 * Dashboard Icon - SaaS Library (Step 3)
 * Grid layout with pulse animation
 * Performance: 60fps | Duration: 800ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface DashboardIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function DashboardIcon({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 2,
  duration = 0.8,
  autoPlay = true,
  onClick,
}: DashboardIconProps) {
  const squaresRef = useRef<(SVGRectElement | null)[]>([]);

  const animate = () => {
    const squares = squaresRef.current.filter(Boolean);

    // Stagger pulse animation
    gsap.fromTo(
      squares,
      { opacity: 0.3, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: duration / 2,
        stagger: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
        transformOrigin: 'center center',
      }
    );

    onClick?.();
  };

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
      aria-label="Dashboard"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="dashboard-icon"
    >
      {/* Grid of 4 squares */}
      <rect
        ref={(el) => (squaresRef.current[0] = el)}
        x="8"
        y="8"
        width="14"
        height="14"
        rx="2"
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        style={{ transformOrigin: '15px 15px' }}
      />
      <rect
        ref={(el) => (squaresRef.current[1] = el)}
        x="26"
        y="8"
        width="14"
        height="14"
        rx="2"
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        style={{ transformOrigin: '33px 15px' }}
      />
      <rect
        ref={(el) => (squaresRef.current[2] = el)}
        x="8"
        y="26"
        width="14"
        height="14"
        rx="2"
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        style={{ transformOrigin: '15px 33px' }}
      />
      <rect
        ref={(el) => (squaresRef.current[3] = el)}
        x="26"
        y="26"
        width="14"
        height="14"
        rx="2"
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        style={{ transformOrigin: '33px 33px' }}
      />
    </svg>
  );
}
