/**
 * Camera Icon - Media Controls Category
 * Camera with shutter animation
 * Performance: 60fps | Duration: 600ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface CameraIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function CameraIcon({
  size = 48,
  color = '#ef4444',
  strokeWidth = 2,
  duration = 0.6,
  onClick,
}: CameraIconProps) {
  const shutterRef = useRef<SVGCircleElement>(null);
  const flashRef = useRef<SVGRectElement>(null);

  const animate = () => {
    const tl = gsap.timeline();

    // Shutter close and open
    tl.to(shutterRef.current, {
      attr: { r: 0 },
      duration: duration / 3,
      ease: 'power2.in',
    });

    // Flash
    tl.to(
      flashRef.current,
      {
        opacity: 1,
        duration: 0.05,
      },
      '-=0.1'
    );

    tl.to(flashRef.current, {
      opacity: 0,
      duration: 0.1,
    });

    // Shutter open
    tl.to(shutterRef.current, {
      attr: { r: 6 },
      duration: duration / 3,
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
      aria-label="Take photo"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="camera-icon"
    >
      {/* Flash effect */}
      <rect
        ref={flashRef}
        x="0"
        y="0"
        width="48"
        height="48"
        fill="white"
        opacity="0"
      />

      {/* Camera body */}
      <rect
        x="6"
        y="14"
        width="36"
        height="26"
        rx="2"
        stroke={color}
        strokeWidth={strokeWidth}
      />

      {/* Top handle */}
      <path
        d="M16 14V10C16 8.89543 16.8954 8 18 8H30C31.1046 8 32 8.89543 32 10V14"
        stroke={color}
        strokeWidth={strokeWidth}
      />

      {/* Lens */}
      <circle cx="24" cy="27" r="8" stroke={color} strokeWidth={strokeWidth} />

      {/* Lens shutter */}
      <circle ref={shutterRef} cx="24" cy="27" r="6" stroke={color} strokeWidth={strokeWidth} fill="none" />

      {/* Flash */}
      <circle cx="36" cy="18" r="2" fill={color} />
    </svg>
  );
}
