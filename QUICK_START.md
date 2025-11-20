# ⚡ Quick Start Guide

**Get up and running in 5 minutes!**

---

## 🚀 Installation (2 minutes)

```bash
# Navigate to project
cd "RASTUDI_V2/SVG animated icons"

# Install dependencies
npm install

# This installs:
# - GSAP 3.12.5 (animations)
# - React 18.2 (UI)
# - Vite 4.3 (build tool)
# - Playwright (testing)
# - ESLint + Prettier (code quality)
```

---

## ✅ Verify Setup (30 seconds)

```bash
# Run verification script
node scripts/verify-setup.js

# Should show all green checkmarks ✅
```

---

## 🎨 Start Development (30 seconds)

```bash
# Start dev server
npm run dev

# Opens http://localhost:3000 automatically
# Hot reload enabled - changes appear instantly!
```

---

## 🧪 Run Tests (30 seconds)

```bash
# Run all tests
npm run test

# Or use interactive UI
npm run test:ui
```

---

## 📚 What You Get

### 1. GSAP Configuration (`src/utils/gsap-config.ts`)

```typescript
import { gsap, EASING_PRESETS, iconAnimations } from '@utils/gsap-config';

// Simple animation
gsap.to(element, {
  opacity: 1,
  duration: 0.5,
  ease: EASING_PRESETS.smooth
});

// Icon-specific animations
iconAnimations.drawCheckmark(pathElement);
iconAnimations.heartBounce(heartElement);
iconAnimations.bellSwing(bellElement);
```

**14 Easing Presets:**
- `smooth`, `natural`, `gentle`
- `elastic`, `elasticMild`, `bounce`, `bounceMild`
- `sharp`, `snap`
- And more...

**11 Animation Presets:**
- `fadeIn`, `fadeOut`
- `scaleUp`, `scaleDown`
- `slideInLeft`, `slideInRight`, `slideInUp`, `slideInDown`
- `rotate360`, `swing`, `pulse`

### 2. Performance Tools (`src/utils/performance.ts`)

```typescript
import { FPSMonitor, createFPSCounter, AnimationProfiler } from '@utils/performance';

// Visual FPS counter
const counter = createFPSCounter();
counter.start();

// Programmatic FPS monitoring
const monitor = new FPSMonitor((fps) => {
  console.log(`FPS: ${fps}`);
});
monitor.start();

// Profile animations
const profiler = new AnimationProfiler();
profiler.start('myAnimation');
// ... run animation ...
profiler.end('myAnimation');
console.log(profiler.getStats('myAnimation'));
```

---

## 🎯 Create Your First Icon (2 minutes)

### Step 1: Create Component

```typescript
// src/components/CheckmarkIcon.tsx
import { useEffect, useRef } from 'react';
import { iconAnimations } from '@utils/gsap-config';

export function CheckmarkIcon() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (pathRef.current) {
      iconAnimations.drawCheckmark(pathRef.current, 0.6);
    }
  }, []);

  return (
    <svg width="48" height="48" viewBox="0 0 48 48">
      <path
        ref={pathRef}
        d="M10 24 L20 34 L40 14"
        stroke="#00ff00"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
```

### Step 2: Use It

```typescript
// src/App.tsx or anywhere
import { CheckmarkIcon } from '@components/CheckmarkIcon';

function App() {
  return (
    <div>
      <h1>My Animated Icon</h1>
      <CheckmarkIcon />
    </div>
  );
}
```

### Step 3: See It!

Open browser → animation plays automatically!

---

## 🛠 Essential Commands

| What You Want | Command |
|---------------|---------|
| **Start dev server** | `npm run dev` |
| **Build for production** | `npm run build` |
| **Preview build** | `npm run preview` |
| **Fix code issues** | `npm run lint:fix` |
| **Format code** | `npm run format` |
| **Run tests** | `npm run test` |
| **Test with UI** | `npm run test:ui` |

---

## 📂 Where to Put Things

| Type | Location | Example |
|------|----------|---------|
| **Icon Components** | `src/components/` | `CheckmarkIcon.tsx` |
| **Animation Configs** | `src/animations/` | `checkmark-config.ts` |
| **Utility Functions** | `src/utils/` | Already has `gsap-config.ts` |
| **CSS Styles** | `src/styles/` | `icons.css` |
| **Demo Pages** | `src/demos/` | `category-a-demo.html` |
| **SVG Files** | `public/icons/` | `checkmark.svg` |
| **Tests** | `tests/` | `checkmark.spec.ts` |

---

## 💡 Quick Tips

### Import with Path Aliases

```typescript
// Instead of: import { gsap } from '../../utils/gsap-config'
import { gsap } from '@utils/gsap-config';

// Available aliases:
import Component from '@components/MyComponent';
import config from '@animations/config';
import styles from '@styles/main.css';
import Demo from '@demos/Demo';
```

### Performance Best Practices

✅ **DO:**
- Animate `transform` and `opacity` (GPU-accelerated)
- Use `will-change` before animations
- Test on mobile devices
- Keep animations < 1 second

❌ **DON'T:**
- Animate `width`, `height`, `left`, `top` (slow)
- Animate too many elements at once
- Forget to clean up timelines

### Monitor Performance

```typescript
import { createFPSCounter } from '@utils/performance';

// Add FPS counter to your page
const counter = createFPSCounter();
counter.start();

// Target: 60fps (green)
// Acceptable: 30-59fps (yellow)
// Poor: <30fps (red)
```

---

## 🎬 Animation Examples

### Fade In

```typescript
gsap.from(element, {
  opacity: 0,
  duration: 0.5,
  ease: EASING_PRESETS.smooth
});
```

### Scale Up with Bounce

```typescript
gsap.from(element, {
  scale: 0,
  duration: 0.5,
  ease: EASING_PRESETS.bounce
});
```

### Rotate Continuously (Loader)

```typescript
iconAnimations.rotateLoop(element, 1); // 1 second per rotation
```

### Slide In from Left

```typescript
gsap.from(element, {
  x: -100,
  opacity: 0,
  duration: 0.6,
  ease: EASING_PRESETS.natural
});
```

### Timeline (Multiple Steps)

```typescript
import { gsapUtils } from '@utils/gsap-config';

const tl = gsapUtils.createTimeline();

tl.from(element1, { opacity: 0 })
  .from(element2, { scale: 0 }, '-=0.2')  // Overlap by 0.2s
  .to(element3, { rotation: 360 });
```

---

## 🧪 Testing Example

```typescript
// tests/checkmark.spec.ts
import { test, expect } from '@playwright/test';

test('checkmark icon animates', async ({ page }) => {
  await page.goto('/');
  
  const icon = page.locator('[data-testid="checkmark"]');
  await expect(icon).toBeVisible();
  
  // Take screenshot after animation
  await page.waitForTimeout(1000);
  await expect(icon).toHaveScreenshot('checkmark.png');
});
```

Run with: `npm run test`

---

## 📖 Full Documentation

- **Complete Setup:** [DEV_SETUP.md](DEV_SETUP.md)
- **Master Plan:** [MASTER_PLAN_7_STEPS.md](MASTER_PLAN_7_STEPS.md)
- **Setup Complete:** [SETUP_COMPLETE.md](SETUP_COMPLETE.md)

---

## 🆘 Troubleshooting

### Port 3000 Already in Use?

```bash
# Change port in vite.config.ts
# Or kill the process:
lsof -ti:3000 | xargs kill -9  # Mac/Linux
```

### TypeScript Errors?

```bash
# Restart TS server in VS Code
Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### Weird Import Errors?

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 🎯 What to Build Next

See **MASTER_PLAN_7_STEPS.md → Step 1** for a list of 10 icons to build:

1. Hamburger Menu → Close (X)
2. Checkmark (Success)
3. Loading Spinner
4. Plus → Minus Toggle
5. Thumbs Up (Like)
6. Heart (Favorite)
7. Bell (Notification)
8. Upload Arrow
9. Download Arrow
10. Refresh/Sync

Pick one and start coding! 🚀

---

**You're all set! Happy animating!** ✨
