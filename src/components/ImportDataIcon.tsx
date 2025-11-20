/**
 * Import/Upload Data Icon - SaaS Library (Step 3)
 * Arrow to document animation
 * Performance: 60fps | Duration: 700ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface ImportDataIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function ImportDataIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 2,
  duration = 0.7,
  autoPlay = true,
  onClick,
}: ImportDataIconProps) {
  const docRef = useRef<SVGGElement>(null);
  const arrowRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!docRef.current || !arrowRef.current) return;

    const tl = gsap.timeline();

    // Set initial state
    gsap.set(arrowRef.current, { y: 10, opacity: 0 });

    // Arrow moves up
    tl.to(arrowRef.current, {
      y: 0,
      opacity: 1,
      duration: duration * 0.7,
      ease: 'power2.out',
    });

    // Pulse document
    tl.to(
      docRef.current,
      {
        scale: 1.05,
        duration: duration * 0.3,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: 1,
        transformOrigin: 'center',
      },
      '-=0.3'
    );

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
      aria-label="Import data"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="import-data-icon"
    >
      {/* Document */}
      <g ref={docRef} style={{ transformOrigin: '24px 28px' }}>
        <path
          d="M14 16H28L34 22V40C34 41.1046 33.1046 42 32 42H14C12.8954 42 12 41.1046 12 40V18C12 16.8954 12.8954 16 14 16Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <path d="M28 16V22H34" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
        <line x1="18" y1="28" x2="28" y2="28" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
        <line x1="18" y1="32" x2="28" y2="32" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
        <line x1="18" y1="36" x2="24" y2="36" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      </g>

      {/* Upload arrow */}
      <g ref={arrowRef}>
        <line x1="24" y1="16" x2="24" y2="6" stroke={color} strokeWidth={strokeWidth + 1} strokeLinecap="round" />
        <polyline points="20,10 24,6 28,10" stroke={color} strokeWidth={strokeWidth + 1} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
