/**
 * Microphone Icon - Communication Category
 * Mic with sound wave animation
 * Performance: 60fps | Duration: 1000ms
 */

import { useRef, useState } from 'react';
import { gsap } from '@utils/gsap-config';

interface MicrophoneIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  isMuted?: boolean;
  onClick?: (isMuted: boolean) => void;
}

export function MicrophoneIcon({
  size = 48,
  color = '#8b5cf6',
  strokeWidth = 2,
  duration = 1.0,
  isMuted = false,
  onClick,
}: MicrophoneIconProps) {
  const [muted, setMuted] = useState(isMuted);
  const wavesRef = useRef<(SVGLineElement | null)[]>([]);
  const slashRef = useRef<SVGLineElement>(null);

  const toggle = () => {
    const newState = !muted;
    setMuted(newState);

    if (!newState) {
      // Animate sound waves
      const waves = wavesRef.current.filter(Boolean);
      waves.forEach((wave, i) => {
        gsap.fromTo(
          wave,
          { scaleY: 0.5 },
          {
            scaleY: 1.5,
            yoyo: true,
            repeat: 3,
            duration: duration / 4,
            delay: i * 0.1,
            ease: 'power1.inOut',
            transformOrigin: 'center',
          }
        );
      });

      // Hide slash
      gsap.to(slashRef.current, {
        opacity: 0,
        duration: 0.2,
      });
    } else {
      // Show slash
      gsap.to(slashRef.current, {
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
      aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
      onClick={toggle}
      style={{ cursor: 'pointer' }}
      data-testid="microphone-icon"
    >
      {/* Microphone */}
      <rect
        x="18"
        y="8"
        width="12"
        height="16"
        rx="6"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <path
        d="M12 22C12 27.5228 16.4772 32 22 32H26C31.5228 32 36 27.5228 36 22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <line
        x1="24"
        y1="32"
        x2="24"
        y2="40"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <line
        x1="18"
        y1="40"
        x2="30"
        y2="40"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Sound waves (when not muted) */}
      {!muted && (
        <>
          <line
            ref={(el) => (wavesRef.current[0] = el)}
            x1="32"
            y1="14"
            x2="32"
            y2="18"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            style={{ transformOrigin: '32px 16px' }}
          />
          <line
            ref={(el) => (wavesRef.current[1] = el)}
            x1="36"
            y1="12"
            x2="36"
            y2="20"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            style={{ transformOrigin: '36px 16px' }}
          />
          <line
            ref={(el) => (wavesRef.current[2] = el)}
            x1="40"
            y1="10"
            x2="40"
            y2="22"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            style={{ transformOrigin: '40px 16px' }}
          />
        </>
      )}

      {/* Mute slash */}
      <line
        ref={slashRef}
        x1="12"
        y1="38"
        x2="36"
        y2="10"
        stroke={color}
        strokeWidth={strokeWidth + 1}
        strokeLinecap="round"
        opacity={muted ? 1 : 0}
      />
    </svg>
  );
}
