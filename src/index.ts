/**
 * @rastudio/animated-icons
 * High-performance animated SVG icons library
 * 60fps guaranteed on all devices
 */

// Category A Icons - Essential UI
export { CheckmarkIcon } from './components/CheckmarkIcon';
export { HamburgerIcon } from './components/HamburgerIcon';
export { LoadingSpinner } from './components/LoadingSpinner';
export { PlusMinusToggle } from './components/PlusMinusToggle';
export { HeartIcon } from './components/HeartIcon';
export { BellIcon } from './components/BellIcon';
export { ThumbsUpIcon } from './components/ThumbsUpIcon';
export { UploadArrow } from './components/UploadArrow';
export { DownloadArrow } from './components/DownloadArrow';
export { RefreshIcon } from './components/RefreshIcon';

// SaaS Icons - Business & Dashboard
export { DashboardIcon } from './components/DashboardIcon';
export { AnalyticsIcon } from './components/AnalyticsIcon';
export { ChartBarIcon } from './components/ChartBarIcon';
export { ChartLineIcon } from './components/ChartLineIcon';
export { ChartPieIcon } from './components/ChartPieIcon';
export { GrowthArrowIcon } from './components/GrowthArrowIcon';
export { UserIcon } from './components/UserIcon';
export { UserGroupIcon } from './components/UserGroupIcon';
export { UserAddIcon } from './components/UserAddIcon';
export { UserPermissionsIcon } from './components/UserPermissionsIcon';
export { DatabaseIcon } from './components/DatabaseIcon';
export { CloudSyncIcon } from './components/CloudSyncIcon';
export { ExportDataIcon } from './components/ExportDataIcon';
export { ImportDataIcon } from './components/ImportDataIcon';
export { ReportsIcon } from './components/ReportsIcon';
export { SettingsIcon } from './components/SettingsIcon';

// Gallery Animations - Advanced Effects
export { PlayPauseMorphIcon } from './components/PlayPauseMorphIcon';
export { SearchCloseMorphIcon } from './components/SearchCloseMorphIcon';
export { ParticleSuccessIcon } from './components/ParticleSuccessIcon';
export { Icon3DHoverEffect } from './components/Icon3DHoverEffect';
export { CircularRevealIcon } from './components/CircularRevealIcon';

// E-commerce Icons (New!)
export { ShoppingCartIcon } from './components/ShoppingCartIcon';
export { CreditCardIcon } from './components/CreditCardIcon';
export { DeliveryTruckIcon } from './components/DeliveryTruckIcon';
export { WishlistHeartIcon } from './components/WishlistHeartIcon';
export { TagIcon } from './components/TagIcon';

// Communication Icons (New!)
export { EmailIcon } from './components/EmailIcon';
export { ChatBubbleIcon } from './components/ChatBubbleIcon';
export { PhoneIcon } from './components/PhoneIcon';
export { VideoCallIcon } from './components/VideoCallIcon';
export { MicrophoneIcon } from './components/MicrophoneIcon';

// Media Controls Icons (New!)
export { VolumeIcon } from './components/VolumeIcon';
export { CameraIcon } from './components/CameraIcon';
export { StopIcon } from './components/StopIcon';
export { SkipIcon } from './components/SkipIcon';
export { FullscreenIcon } from './components/FullscreenIcon';

// Navigation Icons (New!)
export { LocationPinIcon } from './components/LocationPinIcon';
export { CompassIcon } from './components/CompassIcon';
export { NavigationArrowIcon } from './components/NavigationArrowIcon';
export { MapIcon } from './components/MapIcon';
export { RouteIcon } from './components/RouteIcon';

// Utilities
export { 
  gsap,
  GSAP_CONFIG,
  EASING_PRESETS,
  ANIMATION_PRESETS,
  gsapUtils,
  iconAnimations,
  scrollAnimations,
} from './utils/gsap-config';

export {
  FPSMonitor,
  AnimationProfiler,
  MemoryMonitor,
  createFPSCounter,
  throttle,
  debounce,
  checkDevicePerformance,
  measureFrameBudget,
} from './utils/performance';

// Type exports for TypeScript users
export type { default as IconProps } from './types';
