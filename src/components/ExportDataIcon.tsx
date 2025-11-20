/**
 * Export/Download Data Icon - SaaS Library (Step 3)
 * Document to arrow animation
 * Performance: 60fps | Duration: 700ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface ExportDataIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function ExportDataIcon({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 2,
  duration = 0.7,
  autoPlay = true,
  onClick,
}: ExportDataIconProps) {
  const docRef = useRef<SVGGElement>(null);
  const arrowRef = useRef<SVGGElement>(null);

  const animate = () => {
    if (!docRef.current || !arrowRef.current) return;

    const tl = gsap.timeline();

    // Set initial state
    gsap.set(arrowRef.current, { y: -10, opacity: 0 });

    // Pulse document
    tl.to(docRef.current, {
      scale: 1.05,
      duration: duration * 0.3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: 1,
      transformOrigin: 'center',
    });

    // Arrow moves down
    tl.to(
      arrowRef.current,
      {
        y: 0,
        opacity: 1,
        duration: duration * 0.7,
        ease: 'power2.out',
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
      aria-label="Export data"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="export-data-icon"
    >
      {/* Document */}
      <g ref={docRef} style={{ transformOrigin: '24px 20px' }}>
        <path
          d="M14 6H28L34 12V30C34 31.1046 33.1046 32 32 32H14C12.8954 32 12 31.1046 12 30V8C12 6.89543 12.8954 6 14 6Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <path d="M28 6V12H34" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
        <line x1="18" y1="18" x2="28" y2="18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
        <line x1="18" y1="22" x2="28" y2="22" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
        <line x1="18" y1="26" x2="24" y2="26" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      </g>

      {/* Download arrow */}
      <g ref={arrowRef}>
        <line x1="24" y1="32" x2="24" y2="42" stroke={color} strokeWidth={strokeWidth + 1} strokeLinecap="round" />
        <polyline points="20,38 24,42 28,38" stroke={color} strokeWidth={strokeWidth + 1} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
