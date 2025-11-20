/**
 * Database Icon - SaaS Library (Step 3)
 * Cylinder with pulse animation
 * Performance: 60fps | Duration: 800ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface DatabaseIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function DatabaseIcon({
  size = 48,
  color = '#10b981',
  strokeWidth = 2,
  duration = 0.8,
  onClick,
}: DatabaseIconProps) {
  const cylindersRef = useRef<(SVGElement | null)[]>([]);

  const animate = () => {
    const cylinders = cylindersRef.current.filter(Boolean);

    gsap.fromTo(
      cylinders,
      { opacity: 0.5, scaleY: 0.9 },
      {
        opacity: 1,
        scaleY: 1,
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

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Database"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="database-icon"
    >
      <g ref={(el) => (cylindersRef.current[0] = el)}>
        {/* Top ellipse */}
        <ellipse cx="24" cy="12" rx="14" ry="5" stroke={color} strokeWidth={strokeWidth} />
      </g>

      {/* Side lines */}
      <line x1="10" y1="12" x2="10" y2="36" stroke={color} strokeWidth={strokeWidth} />
      <line x1="38" y1="12" x2="38" y2="36" stroke={color} strokeWidth={strokeWidth} />

      {/* Middle divider */}
      <g ref={(el) => (cylindersRef.current[1] = el)}>
        <ellipse cx="24" cy="24" rx="14" ry="5" stroke={color} strokeWidth={strokeWidth} />
      </g>

      {/* Bottom ellipse */}
      <g ref={(el) => (cylindersRef.current[2] = el)}>
        <ellipse cx="24" cy="36" rx="14" ry="5" stroke={color} strokeWidth={strokeWidth} />
      </g>
    </svg>
  );
}
