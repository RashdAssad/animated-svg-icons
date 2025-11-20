/**
 * Play/Pause Morph Icon - Gallery Implementation (Step 4)
 * Inspired by Animocons - smooth shape morphing
 * Performance: 60fps | Duration: 400ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface PlayPauseMorphIconProps {
  size?: number;
  color?: string;
  duration?: number;
  isPlaying?: boolean;
  onClick?: (isPlaying: boolean) => void;
}

export function PlayPauseMorphIcon({
  size = 48,
  color = '#3b82f6',
  duration = 0.4,
  isPlaying = false,
  onClick,
}: PlayPauseMorphIconProps) {
  const [playing, setPlaying] = useState(isPlaying);
  const leftBarRef = useRef<SVGRectElement>(null);
  const rightBarRef = useRef<SVGRectElement>(null);

  const toggle = () => {
    const newState = !playing;
    setPlaying(newState);

    if (newState) {
      // Morph to pause (two bars)
      gsap.to(leftBarRef.current, {
        attr: { x: 14, width: 4, height: 20 },
        duration,
        ease: 'power2.inOut',
      });
      
      gsap.to(rightBarRef.current, {
        attr: { x: 30, width: 4, height: 20, y: 14 },
        duration,
        ease: 'power2.inOut',
      });
    } else {
      // Morph to play (triangle)
      gsap.to(leftBarRef.current, {
        attr: { x: 16, width: 2, height: 20 },
        duration,
        ease: 'power2.inOut',
      });
      
      gsap.to(rightBarRef.current, {
        attr: { x: 32, width: 2, height: 0, y: 24 },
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
      aria-label={playing ? 'Pause' : 'Play'}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="play-pause-morph-icon"
    >
      <circle cx="24" cy="24" r="20" stroke={color} strokeWidth="2" opacity="0.2" />
      
      {/* Morphing shapes */}
      <g>
        {playing ? (
          // Pause state - two bars
          <>
            <rect ref={leftBarRef} x="14" y="14" width="4" height="20" rx="2" fill={color} />
            <rect ref={rightBarRef} x="30" y="14" width="4" height="20" rx="2" fill={color} />
          </>
        ) : (
          // Play state - triangle approximation
          <>
            <rect ref={leftBarRef} x="16" y="14" width="2" height="20" rx="1" fill={color} />
            <polygon points="16,14 32,24 16,34" fill={color} />
            <rect ref={rightBarRef} x="32" y="24" width="2" height="0" rx="1" fill={color} />
          </>
        )}
      </g>
    </svg>
  );
}
