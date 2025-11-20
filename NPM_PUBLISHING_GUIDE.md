# 📦 NPM Publishing Guide - @rastudio/animated-icons

**Package Name:** `@rastudio/animated-icons`  
**Version:** 1.0.0  
**Status:** Ready to Publish ✅

---

## 🎯 Pre-Publishing Checklist

### ✅ Already Done:
- [x] Package.json configured with proper metadata
- [x] Main entry point created (`src/index.ts`)
- [x] Type definitions setup
- [x] Library build configuration (`vite.config.lib.ts`)
- [x] All 31 icons exported
- [x] Utilities exported
- [x] README.md exists
- [x] LICENSE file (MIT)
- [x] Keywords added for discoverability
- [x] Peer dependencies specified

### ⏳ Before Publishing:

- [ ] Create NPM account (if you don't have one)
- [ ] Install vite-plugin-dts dependency
- [ ] Build the library
- [ ] Test the build locally
- [ ] Verify TypeScript types
- [ ] Test in a separate project
- [ ] Review README one more time

---

## 📋 Step-by-Step Publishing Process

### **Step 1: Install Missing Dependency**

```bash
cd "RASTUDI_V2/SVG animated icons"
npm install -D vite-plugin-dts
```

### **Step 2: Create/Login to NPM Account**

If you don't have an NPM account:
```bash
# Go to https://www.npmjs.com/signup
# Create account with email: rik@rastudio.com
```

Login to NPM:
```bash
npm login
# Enter username, password, email
# Enter 2FA code if enabled
```

### **Step 3: Build the Library**

```bash
npm run build:lib
```

This creates the `dist/` folder with:
- `index.js` (CommonJS)
- `index.esm.js` (ES Modules)
- `index.umd.js` (UMD for browsers)
- `index.d.ts` (TypeScript definitions)
- `style.css` (if any)

### **Step 4: Test Locally Before Publishing**

```bash
# In your icon library directory
npm link

# In a test React project
cd /path/to/test-project
npm link @rastudio/animated-icons

# Test importing
import { CheckmarkIcon } from '@rastudio/animated-icons';
```

### **Step 5: Verify Package Contents**

```bash
# See what will be published
npm pack --dry-run

# This shows all files that will be included
```

### **Step 6: Publish to NPM**

```bash
# First time publish (public package)
npm publish --access public

# For updates (after version bump)
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0
npm publish
```

### **Step 7: Verify Publication**

```bash
# Check on NPM registry
https://www.npmjs.com/package/@rastudio/animated-icons

# Install in a new project to test
npm install @rastudio/animated-icons
```

---

## 📖 Usage Examples (For README)

### Installation

```bash
npm install @rastudio/animated-icons gsap react react-dom
```

### Basic Usage

```tsx
import { CheckmarkIcon, DashboardIcon } from '@rastudio/animated-icons';

function App() {
  return (
    <div>
      <CheckmarkIcon size={48} color="#22c55e" />
      <DashboardIcon size={64} autoPlay={true} />
    </div>
  );
}
```

### With Custom Props

```tsx
<HeartIcon
  size={64}
  color="#ef4444"
  duration={0.8}
  isFavorite={true}
  onClick={(isFavorite) => console.log('Heart clicked:', isFavorite)}
/>
```

### Import Utilities

```tsx
import { 
  FPSMonitor, 
  EASING_PRESETS,
  gsapUtils 
} from '@rastudio/animated-icons';

// Monitor FPS
const monitor = new FPSMonitor((fps) => {
  console.log(`Current FPS: ${fps}`);
});
monitor.start();

// Use presets
gsapUtils.safeAnimate(element, {
  opacity: 1,
  ease: EASING_PRESETS.smooth
});
```

---

## 🎨 Package Structure

```
@rastudio/animated-icons/
├── dist/
│   ├── index.js          # CommonJS bundle
│   ├── index.esm.js      # ES Module bundle
│   ├── index.umd.js      # UMD bundle (browser)
│   ├── index.d.ts        # TypeScript definitions
│   └── style.css         # Optional styles
├── src/                  # Source code (not published)
├── README.md
├── LICENSE
└── package.json
```

---

## 🔄 Update Workflow

### When You Add New Icons:

1. **Export the new icon** in `src/index.ts`
   ```typescript
   export { NewAwesomeIcon } from './components/NewAwesomeIcon';
   ```

2. **Bump version** (semantic versioning)
   ```bash
   npm version minor  # New feature (1.0.0 -> 1.1.0)
   ```

3. **Build and publish**
   ```bash
   npm run build:lib
   npm publish
   ```

4. **Update changelog**
   ```markdown
   ## v1.1.0
   - Added NewAwesomeIcon
   - Fixed bug in HeartIcon
   ```

---

## 📊 Version Strategy

Follow Semantic Versioning (semver):

- **MAJOR** (1.0.0 -> 2.0.0): Breaking changes
  - API changes that break existing code
  - Removed icons or props
  - Major refactoring

- **MINOR** (1.0.0 -> 1.1.0): New features (backward compatible)
  - New icons added
  - New props added (with defaults)
  - New utilities

- **PATCH** (1.0.0 -> 1.0.1): Bug fixes
  - Animation fixes
  - Performance improvements
  - Documentation updates

---

## 🚀 Post-Publishing Checklist

After successfully publishing:

- [ ] Update GitHub repository
- [ ] Add NPM badge to README
- [ ] Tweet about the launch
- [ ] Post on LinkedIn
- [ ] Submit to Product Hunt
- [ ] Share in Reddit (r/reactjs, r/webdev)
- [ ] Update your portfolio
- [ ] Add to your website

---

## 📈 NPM Package Badges

Add to your README:

```markdown
[![npm version](https://img.shields.io/npm/v/@rastudio/animated-icons.svg)](https://www.npmjs.com/package/@rastudio/animated-icons)
[![npm downloads](https://img.shields.io/npm/dm/@rastudio/animated-icons.svg)](https://www.npmjs.com/package/@rastudio/animated-icons)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@rastudio/animated-icons)](https://bundlephobia.com/package/@rastudio/animated-icons)
[![license](https://img.shields.io/npm/l/@rastudio/animated-icons.svg)](https://github.com/rastudio/animated-icons/blob/main/LICENSE)
```

---

## 🐛 Troubleshooting

### "Package name too similar to existing package"
- Change name slightly or use scoped package (@username/package)
- We're using `@rastudio/animated-icons` which should be unique

### "You must be logged in to publish packages"
```bash
npm logout
npm login
```

### "402 Payment Required"
- Scoped packages require payment OR
- Use `--access public` flag

### Build fails
```bash
# Clear cache and rebuild
rm -rf dist node_modules package-lock.json
npm install
npm run build:lib
```

### Types not working
- Check `types` field in package.json
- Ensure `.d.ts` files are in dist/
- Try: `npm run build:lib` again

---

## 📞 Support & Resources

- **NPM Docs:** https://docs.npmjs.com/
- **Semantic Versioning:** https://semver.org/
- **Publishing Guide:** https://docs.npmjs.com/cli/v9/commands/npm-publish

---

## ✅ Ready to Publish!

Your package is configured and ready. Just run:

```bash
npm install -D vite-plugin-dts
npm run build:lib
npm login
npm publish --access public
```

**Good luck with your launch! 🎉**
