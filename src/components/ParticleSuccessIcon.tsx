/**
 * Particle Success Icon - Gallery Implementation (Step 4)
 * Inspired by ParticleEffectsButtons - checkmark with confetti burst
 * Performance: 60fps | Duration: 1200ms
 */

import { useRef } from 'react';
import { gsap } from '@utils/gsap-config';

interface ParticleSuccessIconProps {
  size?: number;
  color?: string;
  particleColors?: string[];
  strokeWidth?: number;
  duration?: number;
  onClick?: () => void;
}

export function ParticleSuccessIcon({
  size = 48,
  color = '#22c55e',
  particleColors = ['#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'],
  strokeWidth = 4,
  duration = 1.2,
  onClick,
}: ParticleSuccessIconProps) {
  const checkRef = useRef<SVGPathElement>(null);
  const particlesRef = useRef<(SVGCircleElement | null)[]>([]);

  const animate = () => {
    if (!checkRef.current) return;

    const check = checkRef.current;
    const particles = particlesRef.current.filter(Boolean);
    const length = check.getTotalLength();

    const tl = gsap.timeline();

    // Set up stroke dash for checkmark
    gsap.set(check, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    // Hide particles initially
    gsap.set(particles, { scale: 0, opacity: 1 });

    // Draw checkmark
    tl.to(check, {
      strokeDashoffset: 0,
      duration: duration * 0.4,
      ease: 'power2.out',
    });

    // Burst particles outward
    particles.forEach((particle, i) => {
      if (!particle) return;
      
      const angle = (i / particles.length) * Math.PI * 2;
      const distance = 30;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      tl.to(
        particle,
        {
          scale: 1,
          x,
          y,
          opacity: 1,
          duration: duration * 0.3,
          ease: 'power2.out',
        },
        duration * 0.35
      );

      tl.to(
        particle,
        {
          opacity: 0,
          scale: 0,
          duration: duration * 0.3,
          ease: 'power2.in',
        },
        duration * 0.65
      );
    });

    // Bounce checkmark
    tl.to(
      check,
      {
        scale: 1.2,
        duration: duration * 0.15,
        ease: 'power2.out',
        transformOrigin: 'center',
        yoyo: true,
        repeat: 1,
      },
      duration * 0.5
    );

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
      aria-label="Success with particles"
      onClick={animate}
      style={{ cursor: 'pointer' }}
      data-testid="particle-success-icon"
    >
      {/* Checkmark path */}
      <path
        ref={checkRef}
        d="M10 24 L20 34 L40 14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transformOrigin: '24px 24px' }}
      />

      {/* Particles (circles) */}
      {particleColors.map((particleColor, i) => (
        <circle
          key={i}
          ref={(el) => (particlesRef.current[i] = el)}
          cx="24"
          cy="24"
          r="3"
          fill={particleColor}
          style={{ transformOrigin: '24px 24px' }}
        />
      ))}
    </svg>
  );
}
