/**
 * Chat Bubble Icon - Communication Category
 * Chat bubble with typing dots animation
 * Performance: 60fps | Duration: 1200ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface ChatBubbleIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function ChatBubbleIcon({
  size = 48,
  color = '#22c55e',
  strokeWidth = 2,
  duration = 1.2,
  onClick,
}: ChatBubbleIconProps) {
  const dotsRef = useRef<(SVGCircleElement | null)[]>([]);

  const animate = () => {
    const dots = dotsRef.current.filter(Boolean);

    // Typing animation
    dots.forEach((dot, i) => {
      gsap.to(dot, {
        y: -5,
        duration: duration / 6,
        repeat: 3,
        yoyo: true,
        delay: i * 0.15,
        ease: 'power1.inOut',
      });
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
      aria-label="Chat message"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="chat-bubble-icon"
    >
      {/* Chat bubble */}
      <path
        d="M8 12C8 9.79086 9.79086 8 12 8H36C38.2091 8 40 9.79086 40 12V28C40 30.2091 38.2091 32 36 32H24L16 40V32H12C9.79086 32 8 30.2091 8 28V12Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      
      {/* Typing dots */}
      <circle
        ref={(el) => (dotsRef.current[0] = el)}
        cx="18"
        cy="20"
        r="2"
        fill={color}
      />
      <circle
        ref={(el) => (dotsRef.current[1] = el)}
        cx="24"
        cy="20"
        r="2"
        fill={color}
      />
      <circle
        ref={(el) => (dotsRef.current[2] = el)}
        cx="30"
        cy="20"
        r="2"
        fill={color}
      />
    </svg>
  );
}
