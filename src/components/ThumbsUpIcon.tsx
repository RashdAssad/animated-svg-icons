/**
 * Thumbs Up (Like) Icon - Category A
 * Scale animation with slight bounce
 * Performance: 60fps | Duration: 400ms
 */

import { useRef, useState } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface ThumbsUpIconProps {
  size?: number;
  color?: string;
  filledColor?: string;
  strokeWidth?: number;
  duration?: number;
  isLiked?: boolean;
  onClick?: (isLiked: boolean) => void;
}

export function ThumbsUpIcon({
  size = 48,
  color = '#3b82f6',
  filledColor = '#3b82f6',
  strokeWidth = 2,
  duration = 0.4,
  isLiked = false,
  onClick,
}: ThumbsUpIconProps) {
  const [liked, setLiked] = useState(isLiked);
  const thumbRef = useRef<SVGPathElement>(null);

  const toggle = () => {
    const newState = !liked;
    setLiked(newState);

    if (newState) {
      // Animate to liked (scale up with bounce)
      gsap.fromTo(
        thumbRef.current,
        { scale: 0.9 },
        {
          scale: 1,
          duration,
          ease: EASING_PRESETS.bounceMild,
          transformOrigin: 'center center',
        }
      );
    } else {
      // Animate to unliked (scale down)
      gsap.to(thumbRef.current, {
        scale: 0.9,
        duration: duration * 0.5,
        ease: 'power2.out',
        transformOrigin: 'center center',
        onComplete: () => {
          gsap.to(thumbRef.current, {
            scale: 1,
            duration: duration * 0.5,
            ease: 'power2.out',
          });
        },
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
      aria-label={liked ? 'Unlike' : 'Like'}
      aria-pressed={liked}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="thumbs-up-icon"
    >
      <path
        ref={thumbRef}
        d="M8 20H14V40H8V20ZM16 20L20 8H26C27.1046 8 28 8.89543 28 10V16H38C39.1046 16 40 16.8954 40 18V22C40 22.5304 39.7893 23.0391 39.4142 23.4142L32 32V40H18L16 38V20Z"
        fill={liked ? filledColor : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        style={{ transformOrigin: '24px 24px' }}
      />
    </svg>
  );
}
