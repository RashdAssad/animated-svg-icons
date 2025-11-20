/**
 * Phone Icon - Communication Category
 * Phone with ringing animation
 * Performance: 60fps | Duration: 1000ms
 */

import { useRef } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface PhoneIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function PhoneIcon({
  size = 48,
  color = '#06b6d4',
  strokeWidth = 2,
  duration = 1.0,
  onClick,
}: PhoneIconProps) {
  const phoneRef = useRef<SVGGElement>(null);
  const wavesRef = useRef<(SVGPathElement | null)[]>([]);

  const animate = () => {
    // Shake phone
    gsap.to(phoneRef.current, {
      rotation: 10,
      yoyo: true,
      repeat: 5,
      duration: duration / 6,
      ease: EASING_PRESETS.smooth,
      transformOrigin: 'center',
    });

    // Ripple waves
    const waves = wavesRef.current.filter(Boolean);
    waves.forEach((wave, i) => {
      gsap.fromTo(
        wave,
        { scale: 0.8, opacity: 0.6 },
        {
          scale: 1.4,
          opacity: 0,
          duration: duration,
          delay: i * 0.2,
          ease: 'power2.out',
          transformOrigin: 'center',
        }
      );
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
      aria-label="Phone call"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="phone-icon"
    >
      {/* Ripple waves */}
      <path
        ref={(el) => (wavesRef.current[0] = el)}
        d="M32 10C36 12 40 16 40 22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity="0"
        style={{ transformOrigin: '24px 24px' }}
      />
      <path
        ref={(el) => (wavesRef.current[1] = el)}
        d="M34 14C36 16 38 18 38 22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity="0"
        style={{ transformOrigin: '24px 24px' }}
      />

      {/* Phone */}
      <g ref={phoneRef} style={{ transformOrigin: '20px 24px' }}>
        <path
          d="M14 8C14 6.89543 14.8954 6 16 6H24C25.1046 6 26 6.89543 26 8V40C26 41.1046 25.1046 42 24 42H16C14.8954 42 14 41.1046 14 40V8Z"
          stroke={color}
          strokeWidth={strokeWidth}
        />
        <circle cx="20" cy="38" r="1.5" fill={color} />
      </g>
    </svg>
  );
}
