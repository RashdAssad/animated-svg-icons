# Changelog

All notable changes to @rastudio/animated-icons will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2024-12-XX

### Added
- **20 New Icons** across 4 new categories
- **E-commerce Category (5 icons)**
  - ShoppingCartIcon - Cart with item counter animation
  - CreditCardIcon - Card swipe animation
  - DeliveryTruckIcon - Truck with rotating wheels
  - WishlistHeartIcon - Heart with add/remove animation
  - TagIcon - Price tag with bounce

- **Communication Category (5 icons)**
  - EmailIcon - Envelope with send animation
  - ChatBubbleIcon - Bubble with typing dots
  - PhoneIcon - Phone with ringing effect
  - VideoCallIcon - Camera with recording indicator
  - MicrophoneIcon - Mic with sound waves/mute

- **Media Controls Category (5 icons)**
  - VolumeIcon - Speaker with adjustable volume levels
  - CameraIcon - Camera with shutter animation
  - StopIcon - Square with pulse effect
  - SkipIcon - Double arrow with motion
  - FullscreenIcon - Expanding/collapsing corners

- **Navigation Category (5 icons)**
  - LocationPinIcon - Pin with bounce animation
  - CompassIcon - Compass with rotating needle
  - NavigationArrowIcon - Directional arrow with pulse
  - MapIcon - Folded map with unfold animation
  - RouteIcon - Path with waypoints animation

### Changed
- Updated package description to reflect 51+ icons
- Enhanced README with new icon categories
- Improved TypeScript type definitions

### Performance
- All new icons maintain 60fps performance
- File sizes remain under 3KB per icon
- GPU-accelerated animations throughout

## [1.0.0] - 2024-12-XX

### Initial Release
- **31 Production-Ready Icons**
- **Category A - Essential UI (10 icons)**
  - CheckmarkIcon, HamburgerIcon, LoadingSpinner, PlusMinusToggle
  - HeartIcon, BellIcon, ThumbsUpIcon
  - UploadArrow, DownloadArrow, RefreshIcon

- **SaaS Library (16 icons)**
  - Dashboard, Analytics, Charts (Bar, Line, Pie), Growth
  - User management (User, Group, Add, Permissions)
  - Data operations (Database, Cloud, Export, Import, Reports, Settings)

- **Gallery Animations (5 icons)**
  - PlayPauseMorphIcon, SearchCloseMorphIcon
  - ParticleSuccessIcon, Icon3DHoverEffect, CircularRevealIcon

### Features
- Full TypeScript support
- 60fps performance guarantee
- WCAG 2.1 AA accessibility
- Comprehensive documentation
- Performance monitoring utilities
- 150+ automated tests

### Utilities
- GSAP configuration with 14 easing presets
- FPSMonitor for performance tracking
- AnimationProfiler for timing analysis
- Performance optimization helpers

---

## Release Notes

### v1.1.0 Highlights
- **65% more icons** (31 → 51)
- **4 new categories** expanding use cases
- **E-commerce ready** for online stores
- **Communication suite** for messaging apps
- **Media controls** for video/audio players
- **Navigation tools** for mapping applications

### Migration from v1.0.0
No breaking changes! All v1.0.0 icons and APIs remain unchanged.
Simply install v1.1.0 and start using new icons:

```tsx
import { ShoppingCartIcon, EmailIcon } from '@rastudio/animated-icons';
```

### Performance Impact
- Bundle size increase: Minimal (only if you import new icons)
- Tree-shaking: Still works perfectly
- Performance: All icons maintain 60fps standard

---

## Future Roadmap

### v1.2.0 (Planned)
- Social media icons (10+)
- Weather icons (8+)
- File type icons (12+)

### v1.3.0 (Planned)
- Advanced animations from Phase 2 (Stroke Draw Effects)
- More morphing animations
- Custom animation builder

### v2.0.0 (Planned)
- Framework adapters (Vue, Svelte, Angular)
- Figma plugin
- Animation timeline editor
- WebGL-powered effects

---

**Questions or feedback?** Open an issue on [GitHub](https://github.com/rastudio/animated-icons/issues)
