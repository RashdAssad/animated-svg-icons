/**
 * Price Tag Icon - E-commerce Category
 * Tag with price animation
 * Performance: 60fps | Duration: 500ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface TagIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function TagIcon({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 2,
  duration = 0.5,
  onClick,
}: TagIconProps) {
  const tagRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!tagRef.current) return;

    gsap.fromTo(
      tagRef.current,
      { scale: 0.9, rotation: -10 },
      {
        scale: 1,
        rotation: 0,
        duration,
        ease: EASING_PRESETS.bounceMild,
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
      aria-label="Price tag"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="tag-icon"
    >
      <g ref={tagRef} style={{ transformOrigin: '24px 24px' }}>
        {/* Tag shape */}
        <path
          d="M12 6L36 6C37.1046 6 38 6.89543 38 8V20C38 20.5304 37.7893 21.0391 37.4142 21.4142L24.4142 34.4142C23.6332 35.1953 22.3668 35.1953 21.5858 34.4142L8.58579 21.4142C8.21071 21.0391 8 20.5304 8 20V8C8 6.89543 8.89543 6 10 6H12Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        
        {/* Hole for string */}
        <circle cx="16" cy="14" r="2" fill={color} />
        
        {/* % symbol */}
        <text
          x="28"
          y="18"
          fontSize="12"
          fill={color}
          fontWeight="bold"
          textAnchor="middle"
        >
          %
        </text>
      </g>
    </svg>
  );
}
