/**
 * Email Icon - Communication Category
 * Envelope with send animation
 * Performance: 60fps | Duration: 800ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface EmailIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function EmailIcon({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 2,
  duration = 0.8,
  onClick,
}: EmailIconProps) {
  const envelopeRef = useRef<SVGGElement>(null);
  const flapRef = useRef<SVGPathElement>(null);

  const animate = () => {
    const tl = gsap.timeline();

    // Open flap
    tl.to(flapRef.current, {
      rotation: -180,
      duration: duration * 0.4,
      ease: 'power2.out',
      transformOrigin: 'bottom center',
    });

    // Fly up
    tl.to(
      envelopeRef.current,
      {
        y: -10,
        opacity: 0.8,
        duration: duration * 0.3,
        ease: 'power2.in',
      },
      '-=0.2'
    );

    // Reset
    tl.to(envelopeRef.current, {
      y: 0,
      opacity: 1,
      duration: duration * 0.3,
      ease: 'power2.out',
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
      aria-label="Send email"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="email-icon"
    >
      <g ref={envelopeRef}>
        {/* Envelope body */}
        <rect
          x="6"
          y="12"
          width="36"
          height="24"
          rx="2"
          stroke={color}
          strokeWidth={strokeWidth}
        />
        
        {/* Envelope flap */}
        <path
          ref={flapRef}
          d="M6 12L24 26L42 12"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transformOrigin: '24px 12px' }}
        />
      </g>
    </svg>
  );
}
