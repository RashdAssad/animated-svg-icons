/**
 * Delivery Truck Icon - E-commerce Category
 * Truck moving with wheel rotation
 * Performance: 60fps | Duration: 1000ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface DeliveryTruckIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function DeliveryTruckIcon({
  size = 48,
  color = '#f59e0b',
  strokeWidth = 2,
  duration = 1.0,
  onClick,
}: DeliveryTruckIconProps) {
  const truckRef = useRef<SVGGElement>(null);
  const wheel1Ref = useRef<SVGCircleElement>(null);
  const wheel2Ref = useRef<SVGCircleElement>(null);

  const animate = () => {
    if (!truckRef.current) return;

    const tl = gsap.timeline();

    // Move truck
    tl.fromTo(
      truckRef.current,
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: duration * 0.7,
        ease: 'power2.out',
      }
    );

    // Rotate wheels
    tl.to(
      [wheel1Ref.current, wheel2Ref.current],
      {
        rotation: 360,
        duration: duration,
        ease: 'none',
        transformOrigin: 'center',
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
      role="button"
      aria-label="Delivery truck"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="delivery-truck-icon"
    >
      <g ref={truckRef}>
        {/* Truck body */}
        <rect x="6" y="16" width="20" height="12" rx="1" stroke={color} strokeWidth={strokeWidth} />
        
        {/* Cargo area */}
        <path
          d="M26 20H34L38 24V28H26V20Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        
        {/* Cabin window */}
        <rect x="8" y="18" width="6" height="6" rx="0.5" stroke={color} strokeWidth="1.5" />
        
        {/* Wheels */}
        <circle
          ref={wheel1Ref}
          cx="14"
          cy="34"
          r="4"
          stroke={color}
          strokeWidth={strokeWidth}
          style={{ transformOrigin: '14px 34px' }}
        />
        <circle
          ref={wheel2Ref}
          cx="32"
          cy="34"
          r="4"
          stroke={color}
          strokeWidth={strokeWidth}
          style={{ transformOrigin: '32px 34px' }}
        />
        
        {/* Wheel centers */}
        <circle cx="14" cy="34" r="1.5" fill={color} />
        <circle cx="32" cy="34" r="1.5" fill={color} />
      </g>
    </svg>
  );
}
