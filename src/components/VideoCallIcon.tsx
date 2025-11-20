/**
 * Video Call Icon - Communication Category
 * Camera with recording indicator
 * Performance: 60fps | Duration: 800ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface VideoCallIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  isRecording?: boolean;
  onClick?: (isRecording: boolean) => void;
}

export function VideoCallIcon({
  size = 48,
  color = '#ef4444',
  strokeWidth = 2,
  duration = 0.8,
  isRecording = false,
  onClick,
}: VideoCallIconProps) {
  const [recording, setRecording] = useState(isRecording);
  const indicatorRef = useRef<SVGCircleElement>(null);

  const toggle = () => {
    const newState = !recording;
    setRecording(newState);

    if (newState && indicatorRef.current) {
      // Pulse recording indicator
      gsap.to(indicatorRef.current, {
        scale: 1.2,
        opacity: 0.6,
        yoyo: true,
        repeat: -1,
        duration: duration / 2,
        ease: 'power1.inOut',
      });
    } else {
      gsap.killTweensOf(indicatorRef.current);
      gsap.to(indicatorRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.2,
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
      aria-label={recording ? 'Stop recording' : 'Start video call'}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="video-call-icon"
    >
      {/* Camera body */}
      <rect
        x="6"
        y="14"
        width="26"
        height="20"
        rx="2"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      
      {/* Camera lens */}
      <path
        d="M32 20L40 14V34L32 28"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />

      {/* Recording indicator */}
      {recording && (
        <circle
          ref={indicatorRef}
          cx="12"
          cy="18"
          r="3"
          fill={color}
          style={{ transformOrigin: '12px 18px' }}
        />
      )}
    </svg>
  );
}
