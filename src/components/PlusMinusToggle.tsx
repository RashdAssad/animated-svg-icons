/**
 * Plus/Minus Toggle Icon - Category A
 * Toggles between plus and minus states
 * Performance: 60fps | Duration: 250ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface PlusMinusToggleProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  isPlus?: boolean;
  onClick?: (isPlus: boolean) => void;
}

export function PlusMinusToggle({
  size = 48,
  color = '#000000',
  strokeWidth = 3,
  duration = 0.25,
  isPlus = true,
  onClick,
}: PlusMinusToggleProps) {
  const [plus, setPlus] = useState(isPlus);
  const verticalRef = useRef<SVGLineElement>(null);

  const toggle = () => {
    const newState = !plus;
    setPlus(newState);

    if (newState) {
      // Animate to plus (rotate vertical line back)
      gsap.to(verticalRef.current, {
        rotation: 0,
        duration,
        ease: 'power2.inOut',
      });
    } else {
      // Animate to minus (rotate vertical line 90deg to hide)
      gsap.to(verticalRef.current, {
        rotation: 90,
        duration,
        ease: 'power2.inOut',
      });
    }

    onClick?.(newState);
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="button"
      aria-label={plus ? 'Plus' : 'Minus'}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="plus-minus-toggle"
    >
      <g style={{ transformOrigin: '24px 24px' }}>
        {/* Horizontal line (always visible) */}
        <line
          x1="12"
          y1="24"
          x2="36"
          y2="24"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Vertical line (rotates to become horizontal) */}
        <line
          ref={verticalRef}
          x1="24"
          y1="12"
          x2="24"
          y2="36"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ transformOrigin: '24px 24px' }}
        />
      </g>
    </svg>
  );
}
