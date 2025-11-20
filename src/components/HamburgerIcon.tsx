/**
 * Hamburger Menu Icon - Category A
 * Morphs between hamburger and close (X) state
 * Performance: 60fps | Duration: 300ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface HamburgerIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  isOpen?: boolean;
  onClick?: () => void;
}

export function HamburgerIcon({
  size = 48,
  color = '#000000',
  strokeWidth = 3,
  duration = 0.3,
  isOpen = false,
  onClick,
}: HamburgerIconProps) {
  const [open, setOpen] = useState(isOpen);
  const topRef = useRef<SVGLineElement>(null);
  const middleRef = useRef<SVGLineElement>(null);
  const bottomRef = useRef<SVGLineElement>(null);

  const toggle = () => {
    const newState = !open;
    setOpen(newState);

    const tl = gsap.timeline();

    if (newState) {
      // Animate to X
      tl.to(topRef.current, {
        rotation: 45,
        y: 8,
        duration,
        ease: 'power2.inOut',
      })
        .to(
          middleRef.current,
          {
            opacity: 0,
            duration: duration * 0.5,
          },
          0
        )
        .to(
          bottomRef.current,
          {
            rotation: -45,
            y: -8,
            duration,
            ease: 'power2.inOut',
          },
          0
        );
    } else {
      // Animate back to hamburger
      tl.to(topRef.current, {
        rotation: 0,
        y: 0,
        duration,
        ease: 'power2.inOut',
      })
        .to(
          middleRef.current,
          {
            opacity: 1,
            duration: duration * 0.5,
          },
          duration * 0.3
        )
        .to(
          bottomRef.current,
          {
            rotation: 0,
            y: 0,
            duration,
            ease: 'power2.inOut',
          },
          0
        );
    }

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
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-pressed={open}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="hamburger-icon"
    >
      <g>
        <line
          ref={topRef}
          x1="10"
          y1="16"
          x2="38"
          y2="16"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ transformOrigin: '24px 24px' }}
        />
        <line
          ref={middleRef}
          x1="10"
          y1="24"
          x2="38"
          y2="24"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <line
          ref={bottomRef}
          x1="10"
          y1="32"
          x2="38"
          y2="32"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ transformOrigin: '24px 24px' }}
        />
      </g>
    </svg>
  );
}
