/**
 * Volume Icon - Media Controls Category
 * Speaker with sound waves that adjust to volume level
 * Performance: 60fps | Duration: 400ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface VolumeIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  volumeLevel?: number; // 0-3 (0=muted, 3=max)
  onClick?: (level: number) => void;
}

export function VolumeIcon({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 2,
  duration = 0.4,
  volumeLevel = 2,
  onClick,
}: VolumeIconProps) {
  const [level, setLevel] = useState(volumeLevel);
  const wavesRef = useRef<(SVGPathElement | null)[]>([]);

  const toggle = () => {
    const newLevel = (level + 1) % 4;
    setLevel(newLevel);

    // Animate visible waves based on level
    wavesRef.current.forEach((wave, i) => {
      if (wave) {
        gsap.to(wave, {
          opacity: i < newLevel ? 1 : 0,
          scale: i < newLevel ? 1 : 0,
          duration,
          ease: 'power2.out',
        });
      }
    });

    onClick?.(newLevel);
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="button"
      aria-label={`Volume level ${level}`}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="volume-icon"
    >
      {/* Speaker */}
      <path
        d="M18 16H12C10.8954 16 10 16.8954 10 18V30C10 31.1046 10.8954 32 12 32H18L26 38V10L18 16Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />

      {/* Mute X (level 0) */}
      {level === 0 && (
        <>
          <line x1="30" y1="20" x2="38" y2="28" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
          <line x1="38" y1="20" x2="30" y2="28" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
        </>
      )}

      {/* Sound waves */}
      <path
        ref={(el) => (wavesRef.current[0] = el)}
        d="M30 20C31 21 32 22.5 32 24C32 25.5 31 27 30 28"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={level >= 1 ? 1 : 0}
      />
      <path
        ref={(el) => (wavesRef.current[1] = el)}
        d="M34 16C36 18 38 20.5 38 24C38 27.5 36 30 34 32"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={level >= 2 ? 1 : 0}
      />
      <path
        ref={(el) => (wavesRef.current[2] = el)}
        d="M38 12C41 15 44 19 44 24C44 29 41 33 38 36"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={level >= 3 ? 1 : 0}
      />
    </svg>
  );
}
