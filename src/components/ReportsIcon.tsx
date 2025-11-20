/**
 * Reports Dashboard Icon - SaaS Library (Step 3)
 * Document with checkmarks appearing
 * Performance: 60fps | Duration: 900ms
 */

import { useEffect, useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface ReportsIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  autoPlay?: boolean;
  onClick?: () => void;
}

export function ReportsIcon({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 2,
  duration = 0.9,
  autoPlay = true,
  onClick,
}: ReportsIconProps) {
  const docRef = useRef<SVGGElement>(null);
  const checksRef = useRef<(SVGPathElement | null)[]>([]);

  const animate = () => {
    if (!docRef.current) return;

    const checks = checksRef.current.filter(Boolean);
    const tl = gsap.timeline();

    // Set initial state
    gsap.set(docRef.current, { scale: 0.9, opacity: 0 });
    gsap.set(checks, { scale: 0, opacity: 0 });

    // Animate document appearing
    tl.to(docRef.current, {
      scale: 1,
      opacity: 1,
      duration: duration * 0.4,
      ease: 'back.out(1.7)',
      transformOrigin: 'center',
    });

    // Animate checkmarks appearing with stagger
    tl.to(checks, {
      scale: 1,
      opacity: 1,
      duration: duration * 0.2,
      stagger: 0.15,
      ease: 'back.out(2)',
      transformOrigin: 'center',
    });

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
      aria-label="Reports"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      data-testid="reports-icon"
    >
      {/* Document outline */}
      <g ref={docRef} style={{ transformOrigin: '24px 24px' }}>
        <path
          d="M12 6H30L38 14V40C38 41.1046 37.1046 42 36 42H12C10.8954 42 10 41.1046 10 40V8C10 6.89543 10.8954 6 12 6Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <path d="M30 6V14H38" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      </g>

      {/* Checkmark 1 */}
      <path
        ref={(el) => (checksRef.current[0] = el)}
        d="M16 20L19 23L26 16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transformOrigin: '21px 19.5px' }}
      />

      {/* Checkmark 2 */}
      <path
        ref={(el) => (checksRef.current[1] = el)}
        d="M16 28L19 31L26 24"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transformOrigin: '21px 27.5px' }}
      />

      {/* Checkmark 3 */}
      <path
        ref={(el) => (checksRef.current[2] = el)}
        d="M16 36L19 39L26 32"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transformOrigin: '21px 35.5px' }}
      />
    </svg>
  );
}
