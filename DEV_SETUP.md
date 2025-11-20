# 🛠 Development Environment Setup Guide

Complete guide for setting up and working with the Animated SVG Icons project.

---

## 📋 Prerequisites

Before starting, ensure you have:

- **Node.js** >= 18.0.0 (LTS recommended)
- **npm** >= 9.0.0 or **yarn** >= 1.22.0
- **Git** for version control
- Modern code editor (VS Code recommended)

### Check Your Versions

```bash
node --version   # Should be 18.x or higher
npm --version    # Should be 9.x or higher
git --version    # Any recent version
```

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd "RASTUDI_V2/SVG animated icons"
npm install
```

This will install:
- **React** + **TypeScript** for UI development
- **GSAP** for high-performance animations
- **Vite** as build tool
- **Playwright** for testing
- **ESLint** + **Prettier** for code quality

### 2. Start Development Server

```bash
npm run dev
```

This will:
- Start Vite dev server on `http://localhost:3000`
- Enable Hot Module Replacement (HMR)
- Open browser automatically

### 3. View Your Changes

Edit any file in `src/` and see changes instantly!

---

## 📁 Project Structure

```
RASTUDI_V2/SVG animated icons/
├── src/
│   ├── components/        # Reusable icon components
│   ├── animations/        # GSAP animation configurations
│   ├── styles/           # CSS/SCSS files
│   ├── utils/            # Helper functions & utilities
│   │   ├── gsap-config.ts      # GSAP presets & helpers
│   │   └── performance.ts      # Performance monitoring
│   └── demos/            # Demo pages
│
├── public/
│   └── icons/            # SVG source files
│
├── tests/                # Playwright test files
│   └── example.spec.ts   # Example test suite
│
├── index.html            # Main entry point
├── package.json          # Dependencies & scripts
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript config
├── playwright.config.ts  # Testing configuration
├── .eslintrc.json        # ESLint rules
└── .prettierrc           # Code formatting rules
```

---

## 🎨 Development Workflow

### Creating a New Animated Icon

1. **Create SVG Component** in `src/components/`

```typescript
// src/components/CheckmarkIcon.tsx
import { useEffect, useRef } from 'react';
import { gsap, iconAnimations } from '@utils/gsap-config';

export function CheckmarkIcon() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (pathRef.current) {
      iconAnimations.drawCheckmark(pathRef.current);
    }
  }, []);

  return (
    <svg width="48" height="48" viewBox="0 0 48 48">
      <path
        ref={pathRef}
        d="M10 24 L20 34 L40 14"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
    </svg>
  );
}
```

2. **Add Animation Config** in `src/animations/`

```typescript
// src/animations/checkmark-config.ts
import { gsap } from '@utils/gsap-config';

export const checkmarkAnimation = (element: SVGPathElement) => {
  const length = element.getTotalLength();
  
  return gsap.fromTo(
    element,
    {
      strokeDasharray: length,
      strokeDashoffset: length,
    },
    {
      strokeDashoffset: 0,
      duration: 0.6,
      ease: 'power2.out',
    }
  );
};
```

3. **Create Demo Page** in `src/demos/`

4. **Add Tests** in `tests/`

---

## 🧪 Testing

### Run All Tests

```bash
npm run test
```

### Interactive Test UI

```bash
npm run test:ui
```

### Debug Tests

```bash
npm run test:debug
```

### Visual Regression Testing

Playwright automatically captures screenshots for comparison:

```typescript
// Example test
test('icon renders correctly', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('homepage.png');
});
```

Screenshots are stored in `tests/` and compared on subsequent runs.

---

## 📏 Code Quality

### Linting

```bash
# Check for issues
npm run lint

# Auto-fix issues
npm run lint:fix
```

### Formatting

```bash
# Check formatting
npm run format:check

# Auto-format code
npm run format
```

### Pre-commit Hooks

Husky runs linting and formatting automatically before each commit:

```bash
# Initialize Husky (first time only)
npm run prepare
```

---

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code for issues |
| `npm run lint:fix` | Fix linting issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run test` | Run Playwright tests |
| `npm run test:ui` | Run tests with UI |
| `npm run test:debug` | Debug tests |

---

## 🎯 GSAP Usage

### Import GSAP

```typescript
import { gsap, EASING_PRESETS, iconAnimations } from '@utils/gsap-config';
```

### Simple Animation

```typescript
gsap.to(element, {
  opacity: 1,
  duration: 0.5,
  ease: EASING_PRESETS.smooth,
});
```

### Using Presets

```typescript
// Icon-specific animations
iconAnimations.drawCheckmark(pathElement);
iconAnimations.heartBounce(heartElement);
iconAnimations.bellSwing(bellElement);
```

### Performance Monitoring

```typescript
import { FPSMonitor, AnimationProfiler } from '@utils/performance';

// Monitor FPS
const monitor = new FPSMonitor((fps) => {
  console.log(`Current FPS: ${fps}`);
});
monitor.start();

// Profile animation
const profiler = new AnimationProfiler();
profiler.start('myAnimation');
// ... run animation ...
profiler.end('myAnimation');
console.log(profiler.getStats('myAnimation'));
```

---

## 🎭 Path Aliases

Use convenient path aliases in imports:

```typescript
import Component from '@components/MyComponent';
import { gsap } from '@utils/gsap-config';
import styles from '@styles/main.css';
import config from '@animations/config';
```

Configured in `vite.config.ts` and `tsconfig.json`.

---

## 🐛 Debugging

### VS Code Configuration

Recommended extensions (`.vscode/extensions.json`):

- ESLint
- Prettier
- TypeScript
- Playwright Test

### Browser DevTools

1. Open Chrome DevTools (F12)
2. Go to Performance tab
3. Record animation
4. Check for:
   - Frame rate (should be 60fps)
   - Paint operations
   - JavaScript execution time

### Performance Profiling

```typescript
import { measureFrameBudget } from '@utils/performance';

measureFrameBudget(() => {
  // Your animation code
});
// Logs: "Frame budget used: 8.5ms (50.9% of 16.67ms)"
```

---

## 🚀 Building for Production

### Create Optimized Build

```bash
npm run build
```

This creates:
- Minified JavaScript bundles
- Optimized CSS
- Source maps
- Code-split chunks

Output in `dist/` folder.

### Preview Build

```bash
npm run preview
```

Test production build locally at `http://localhost:4173`.

---

## 📊 Performance Targets

| Metric | Target | How to Measure |
|--------|--------|----------------|
| FPS | 60fps | Use FPSMonitor utility |
| File Size | < 5KB per icon | Check build output |
| Load Time | < 100ms | Lighthouse / DevTools |
| CPU Usage | < 10% | Task Manager |
| First Paint | < 1s | Lighthouse |
| Interactive | < 2s | Lighthouse |

---

## 🔒 Best Practices

### Animation Performance

✅ **DO:**
- Use `transform` and `opacity` (GPU-accelerated)
- Set `will-change` before animations
- Clear `will-change` after animations complete
- Use `requestAnimationFrame`
- Test on mobile devices

❌ **DON'T:**
- Animate `left`, `top`, `width`, `height` (causes layout)
- Animate too many elements at once
- Forget to clean up GSAP timelines
- Use heavy filters during animation

### Code Organization

✅ **DO:**
- Keep components small and focused
- Separate animation logic from components
- Use TypeScript types
- Write tests for complex animations
- Document non-obvious code

❌ **DON'T:**
- Inline complex animations in components
- Use `any` type
- Skip error handling
- Commit without running linter

---

## 🆘 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

```bash
# Restart TypeScript server in VS Code
Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### GSAP Plugins Not Working

Some GSAP plugins require Club membership:
- DrawSVGPlugin
- MorphSVGPlugin

Free alternatives are provided in `gsap-config.ts`.

---

## 📚 Additional Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Playwright Docs](https://playwright.dev/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests: `npm run test`
4. Run linter: `npm run lint:fix`
5. Format code: `npm run format`
6. Commit with descriptive message
7. Push and create pull request

---

## 📝 Next Steps

After setup is complete:

1. ✅ Review existing demos in browser
2. ✅ Explore `src/utils/gsap-config.ts` for animation helpers
3. ✅ Create your first animated icon
4. ✅ Write tests for your icon
5. ✅ Check performance with monitoring tools

**Ready to build amazing animations!** 🎉

---

**Need Help?** Check the main project documentation:
- [MASTER_PLAN_7_STEPS.md](MASTER_PLAN_7_STEPS.md)
- [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)
- [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)
