/**
 * Route Icon - Navigation Category
 * Path with waypoints animation
 * Performance: 60fps | Duration: 1000ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface RouteIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function RouteIcon({
  size = 48,
  color = '#f59e0b',
  strokeWidth = 2,
  duration = 1.0,
  onClick,
}: RouteIconProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<(SVGCircleElement | null)[]>([]);

  const animate = () => {
    if (!pathRef.current) return;

    const path = pathRef.current;
    const dots = dotsRef.current.filter(Boolean);
    const length = path.getTotalLength();

    const tl = gsap.timeline();

    // Set up stroke dash
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    // Draw path
    tl.to(path, {
      strokeDashoffset: 0,
      duration: duration * 0.7,
      ease: 'power2.inOut',
    });

    // Animate waypoint dots sequentially
    tl.fromTo(
      dots,
      { scale: 0 },
      {
        scale: 1,
        duration: duration * 0.1,
        stagger: 0.1,
        ease: 'back.out(2)',
      },
      duration * 0.4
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
      aria-label="Route"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="route-icon"
    >
      {/* Route path */}
      <path
        ref={pathRef}
        d="M8 40C8 40 12 32 16 28C20 24 24 24 28 20C32 16 36 8 40 8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray="0"
      />

      {/* Waypoint dots */}
      <circle
        ref={(el) => (dotsRef.current[0] = el)}
        cx="8"
        cy="40"
        r="4"
        fill={color}
        stroke="white"
        strokeWidth="2"
      />
      <circle
        ref={(el) => (dotsRef.current[1] = el)}
        cx="16"
        cy="28"
        r="3"
        fill={color}
        stroke="white"
        strokeWidth="2"
      />
      <circle
        ref={(el) => (dotsRef.current[2] = el)}
        cx="28"
        cy="20"
        r="3"
        fill={color}
        stroke="white"
        strokeWidth="2"
      />
      <circle
        ref={(el) => (dotsRef.current[3] = el)}
        cx="40"
        cy="8"
        r="4"
        fill={color}
        stroke="white"
        strokeWidth="2"
      />
    </svg>
  );
}
