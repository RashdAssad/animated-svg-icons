/**
 * Heart Favorite Icon - Category A
 * Scale animation with elastic bounce
 * Performance: 60fps | Duration: 500ms
 */

import { useRef, useState } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface HeartIconProps {
  size?: number;
  color?: string;
  filledColor?: string;
  strokeWidth?: number;
  duration?: number;
  isFavorite?: boolean;
  onClick?: (isFavorite: boolean) => void;
}

export function HeartIcon({
  size = 48,
  color = '#ef4444',
  filledColor = '#ef4444',
  strokeWidth = 2,
  duration = 0.5,
  isFavorite = false,
  onClick,
}: HeartIconProps) {
  const [favorite, setFavorite] = useState(isFavorite);
  const heartRef = useRef<SVGPathElement>(null);

  const toggle = () => {
    const newState = !favorite;
    setFavorite(newState);

    if (newState) {
      // Animate to favorite (scale up with bounce)
      gsap.fromTo(
        heartRef.current,
        { scale: 0.8 },
        {
          scale: 1,
          duration,
          ease: EASING_PRESETS.elasticMild,
          transformOrigin: 'center center',
        }
      );
    } else {
      // Animate out of favorite (scale down)
      gsap.fromTo(
        heartRef.current,
        { scale: 1 },
        {
          scale: 0.8,
          duration: duration * 0.6,
          ease: 'power2.out',
          transformOrigin: 'center center',
          onComplete: () => {
            gsap.to(heartRef.current, {
              scale: 1,
              duration: duration * 0.4,
              ease: 'power2.out',
            });
          },
        }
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
      aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
      aria-pressed={favorite}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="heart-icon"
    >
      <path
        ref={heartRef}
        d="M24 42L21.55 39.77C13.4 32.36 8 27.4 8 21.5C8 16.54 11.84 12.7 16.8 12.7C19.66 12.7 22.42 14.04 24 16.09C25.58 14.04 28.34 12.7 31.2 12.7C36.16 12.7 40 16.54 40 21.5C40 27.4 34.6 32.36 26.45 39.77L24 42Z"
        fill={favorite ? filledColor : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        style={{ transformOrigin: '24px 27px' }}
      />
    </svg>
  );
}
