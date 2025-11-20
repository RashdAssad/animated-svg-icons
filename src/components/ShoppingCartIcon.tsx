/**
 * Shopping Cart Icon - E-commerce Category
 * Cart with item counter animation
 * Performance: 60fps | Duration: 500ms
 */

import { useRef, useState } from 'react';
import { gsap, EASING_PRESETS } from '@utils/gsap-config';

interface ShoppingCartIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  itemCount?: number;
  onClick?: () => void;
}

export function ShoppingCartIcon({
  size = 48,
  color = '#3b82f6',
  strokeWidth = 2,
  duration = 0.5,
  itemCount = 0,
  onClick,
}: ShoppingCartIconProps) {
  const [count, setCount] = useState(itemCount);
  const cartRef = useRef<SVGGElement>(null);
  const badgeRef = useRef<SVGGElement>(null);

  const addItem = () => {
    const newCount = count + 1;
    setCount(newCount);

    // Bounce cart
    gsap.fromTo(
      cartRef.current,
      { scale: 1 },
      {
        scale: 1.2,
        duration: duration / 2,
        yoyo: true,
        repeat: 1,
        ease: EASING_PRESETS.elasticMild,
        transformOrigin: 'center bottom',
      }
    );

    // Pop badge
    if (badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { scale: 0.8 },
        {
          scale: 1,
          duration: duration / 2,
          ease: EASING_PRESETS.bounceMild,
        }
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
      aria-label={`Shopping cart with ${count} items`}
      onClick={addItem}
      style={{ cursor: 'pointer' }}
      data-testid="shopping-cart-icon"
    >
      <g ref={cartRef} style={{ transformOrigin: '24px 38px' }}>
        {/* Cart body */}
        <path
          d="M8 8H12L16 28H36L40 12H14"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Wheels */}
        <circle cx="18" cy="38" r="2" fill={color} />
        <circle cx="34" cy="38" r="2" fill={color} />
      </g>

      {/* Item count badge */}
      {count > 0 && (
        <g ref={badgeRef} style={{ transformOrigin: '36px 12px' }}>
          <circle cx="36" cy="12" r="8" fill="#ef4444" />
          <text
            x="36"
            y="16"
            textAnchor="middle"
            fill="white"
            fontSize="10"
            fontWeight="bold"
          >
            {count > 9 ? '9+' : count}
          </text>
        </g>
      )}
    </svg>
  );
}
