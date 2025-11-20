/**
 * Cloud Sync Icon - SaaS Library (Step 3)
 * Cloud with circular arrows animation
 * Performance: 60fps | Duration: 1000ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface CloudSyncIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function CloudSyncIcon({
  size = 48,
  color = '#06b6d4',
  strokeWidth = 2,
  duration = 1.0,
  onClick,
}: CloudSyncIconProps) {
  const arrowsRef = useRef<SVGGElement>(null);
  const cloudRef = useRef<SVGPathElement>(null);

  const animate = () => {
    const tl = gsap.timeline();

    // Pulse cloud
    tl.to(cloudRef.current, {
      scale: 1.05,
      duration: duration / 3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: 1,
      transformOrigin: 'center center',
    });

    // Rotate arrows
    tl.to(
      arrowsRef.current,
      {
        rotation: 360,
        duration: duration,
        ease: 'power2.inOut',
        transformOrigin: 'center center',
      },
      0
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
      aria-label="Cloud sync"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="cloud-sync-icon"
    >
      {/* Cloud */}
      <path
        ref={cloudRef}
        d="M36 24C36 21 34 18 30 18C30 14 27 10 22 10C17 10 14 13 14 17C11 17 8 19 8 23C8 26 10 28 13 28H35C37.5 28 40 26 40 23C40 20 38 24 36 24Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        style={{ transformOrigin: '24px 19px' }}
      />

      {/* Sync arrows */}
      <g ref={arrowsRef} style={{ transformOrigin: '24px 36px' }}>
        {/* Circular arrow path */}
        <path
          d="M30 36 A6 6 0 1 1 18 36"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Arrow heads */}
        <polyline
          points="17,34 18,36 20,35"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <polyline
          points="31,34 30,36 28,35"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
