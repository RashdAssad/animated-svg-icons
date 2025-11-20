/**
 * Common type definitions for animated icons
 */

export interface BaseIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export interface ToggleIconProps extends BaseIconProps {
  isActive?: boolean;
  onToggle?: (isActive: boolean) => void;
}

export interface AnimatedIconProps extends BaseIconProps {
  autoPlay?: boolean;
  onComplete?: () => void;
  onStart?: () => void;
}

export default BaseIconProps;
