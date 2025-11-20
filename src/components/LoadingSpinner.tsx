/**
 * Loading Spinner Icon - Category A
 * Continuous rotation animation (CSS-based, no GSAP needed)
 * Performance: 60fps | Pure CSS animation
 */

import { CSSProperties } from 'react';

interface LoadingSpinnerProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  speed?: number; // Duration in seconds for one rotation
}

export function LoadingSpinner({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 4,
  speed = 1,
}: LoadingSpinnerProps) {
  const spinnerStyle: CSSProperties = {
    animation: `spin ${speed}s linear infinite`,
    transformOrigin: 'center',
  };

  return (
    <>
      <style>
        {`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Loading"
        aria-busy="true"
        data-testid="loading-spinner"
        style={spinnerStyle}
      >
        <circle
          cx="24"
          cy="24"
          r="20"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray="80 50"
          opacity="0.8"
        />
      </svg>
    </>
  );
}
