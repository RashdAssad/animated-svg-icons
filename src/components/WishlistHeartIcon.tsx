/**
 * Wishlist Heart Icon - E-commerce Category
 * Heart with plus sign animation
 * Performance: 60fps | Duration: 600ms
 */

import { useRef, useState } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface WishlistHeartIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  isInWishlist?: boolean;
  onClick?: (isInWishlist: boolean) => void;
}

export function WishlistHeartIcon({
  size = 48,
  color = '#ec4899',
  strokeWidth = 2,
  duration = 0.6,
  isInWishlist = false,
  onClick,
}: WishlistHeartIconProps) {
  const [inWishlist, setInWishlist] = useState(isInWishlist);
  const heartRef = useRef<SVGPathElement>(null);
  const plusRef = useRef<SVGGElement>(null);

  const toggle = () => {
    const newState = !inWishlist;
    setInWishlist(newState);

    // Heart animation
    gsap.fromTo(
      heartRef.current,
      { scale: 0.8 },
      {
        scale: 1,
        duration: duration,
        ease: EASING_PRESETS.elasticMild,
        transformOrigin: 'center',
      }
    );

    // Plus animation
    if (!newState && plusRef.current) {
      gsap.to(plusRef.current, {
        scale: 1,
        opacity: 1,
        duration: duration * 0.5,
        ease: 'back.out(2)',
      });
    } else if (plusRef.current) {
      gsap.to(plusRef.current, {
        scale: 0,
        opacity: 0,
        duration: duration * 0.3,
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
      aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="wishlist-heart-icon"
    >
      {/* Heart */}
      <path
        ref={heartRef}
        d="M24 42L21.55 39.77C13.4 32.36 8 27.4 8 21.5C8 16.54 11.84 12.7 16.8 12.7C19.66 12.7 22.42 14.04 24 16.09C25.58 14.04 28.34 12.7 31.2 12.7C36.16 12.7 40 16.54 40 21.5C40 27.4 34.6 32.36 26.45 39.77L24 42Z"
        fill={inWishlist ? color : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
        style={{ transformOrigin: '24px 27px' }}
      />

      {/* Plus sign (when not in wishlist) */}
      {!inWishlist && (
        <g ref={plusRef} style={{ transformOrigin: '36px 12px' }}>
          <circle cx="36" cy="12" r="8" fill={color} opacity="0.9" />
          <line x1="36" y1="8" x2="36" y2="16" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="12" x2="40" y2="12" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
