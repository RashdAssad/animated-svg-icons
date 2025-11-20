/**
 * Search/Close Morph Icon - Gallery Implementation (Step 4)
 * Inspired by Animocons - magnifying glass to X
 * Performance: 60fps | Duration: 500ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface SearchCloseMorphIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  isSearchActive?: boolean;
  onClick?: (isSearchActive: boolean) => void;
}

export function SearchCloseMorphIcon({
  size = 48,
  color = '#000000',
  strokeWidth = 3,
  duration = 0.5,
  isSearchActive = false,
  onClick,
}: SearchCloseMorphIconProps) {
  const [searchActive, setSearchActive] = useState(isSearchActive);
  const circleRef = useRef<SVGCircleElement>(null);
  const handleRef = useRef<SVGLineElement>(null);
  const line1Ref = useRef<SVGLineElement>(null);
  const line2Ref = useRef<SVGLineElement>(null);

  const toggle = () => {
    const newState = !searchActive;
    setSearchActive(newState);

    const tl = gsap.timeline();

    if (newState) {
      // Morph to close (X)
      tl.to(circleRef.current, {
        attr: { r: 0 },
        duration: duration * 0.4,
        ease: 'power2.in',
      });
      
      tl.to(
        handleRef.current,
        {
          opacity: 0,
          duration: duration * 0.2,
        },
        0
      );

      tl.to(
        [line1Ref.current, line2Ref.current],
        {
          opacity: 1,
          scale: 1,
          duration: duration * 0.6,
          ease: 'back.out(1.7)',
          transformOrigin: 'center',
        },
        duration * 0.4
      );
    } else {
      // Morph to search
      tl.to([line1Ref.current, line2Ref.current], {
        opacity: 0,
        scale: 0,
        duration: duration * 0.4,
        ease: 'power2.in',
      });

      tl.to(
        circleRef.current,
        {
          attr: { r: 10 },
          duration: duration * 0.6,
          ease: 'back.out(1.7)',
        },
        duration * 0.4
      );

      tl.to(
        handleRef.current,
        {
          opacity: 1,
          duration: duration * 0.2,
        },
        duration * 0.8
      );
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
      aria-label={searchActive ? 'Close search' : 'Open search'}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="search-close-morph-icon"
    >
      {/* Magnifying glass circle */}
      <circle
        ref={circleRef}
        cx="20"
        cy="20"
        r="10"
        stroke={color}
        strokeWidth={strokeWidth}
      />

      {/* Magnifying glass handle */}
      <line
        ref={handleRef}
        x1="28"
        y1="28"
        x2="36"
        y2="36"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Close X lines (hidden initially) */}
      <line
        ref={line1Ref}
        x1="14"
        y1="14"
        x2="34"
        y2="34"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity="0"
        style={{ transformOrigin: '24px 24px' }}
      />
      <line
        ref={line2Ref}
        x1="34"
        y1="14"
        x2="14"
        y2="34"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity="0"
        style={{ transformOrigin: '24px 24px' }}
      />
    </svg>
  );
}
