/**
 * Fullscreen Icon - Media Controls Category
 * Expand/collapse with corner animations
 * Performance: 60fps | Duration: 500ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface FullscreenIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  isFullscreen?: boolean;
  onClick?: (isFullscreen: boolean) => void;
}

export function FullscreenIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 2,
  duration = 0.5,
  isFullscreen = false,
  onClick,
}: FullscreenIconProps) {
  const [fullscreen, setFullscreen] = useState(isFullscreen);
  const cornersRef = useRef<(SVGGElement | null)[]>([]);

  const toggle = () => {
    const newState = !fullscreen;
    setFullscreen(newState);

    cornersRef.current.forEach((corner) => {
      if (corner) {
        if (newState) {
          // Expand (corners go outward)
          gsap.to(corner, {
            scale: 1.2,
            duration,
            ease: 'back.out(1.7)',
            transformOrigin: 'center',
          });
        } else {
          // Collapse (corners go inward)
          gsap.to(corner, {
            scale: 1,
            duration,
            ease: 'back.out(1.7)',
            transformOrigin: 'center',
          });
        }
      }
    });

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
      aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="fullscreen-icon"
    >
      {fullscreen ? (
        // Exit fullscreen (arrows pointing inward)
        <>
          <g ref={(el) => (cornersRef.current[0] = el)} style={{ transformOrigin: '14px 14px' }}>
            <polyline points="18,10 18,18 10,18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g ref={(el) => (cornersRef.current[1] = el)} style={{ transformOrigin: '34px 14px' }}>
            <polyline points="30,10 30,18 38,18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g ref={(el) => (cornersRef.current[2] = el)} style={{ transformOrigin: '14px 34px' }}>
            <polyline points="18,38 18,30 10,30" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g ref={(el) => (cornersRef.current[3] = el)} style={{ transformOrigin: '34px 34px' }}>
            <polyline points="30,38 30,30 38,30" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      ) : (
        // Enter fullscreen (arrows pointing outward)
        <>
          <g ref={(el) => (cornersRef.current[0] = el)} style={{ transformOrigin: '14px 14px' }}>
            <polyline points="10,18 10,10 18,10" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g ref={(el) => (cornersRef.current[1] = el)} style={{ transformOrigin: '34px 14px' }}>
            <polyline points="38,18 38,10 30,10" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g ref={(el) => (cornersRef.current[2] = el)} style={{ transformOrigin: '14px 34px' }}>
            <polyline points="10,30 10,38 18,38" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g ref={(el) => (cornersRef.current[3] = el)} style={{ transformOrigin: '34px 34px' }}>
            <polyline points="38,30 38,38 30,38" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      )}
    </svg>
  );
}
