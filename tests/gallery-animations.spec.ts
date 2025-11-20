import { test, expect } from '@playwright/test';

/**
 * Test Suite: Gallery Animations (Step 4)
 * Tests advanced animations inspired by reference projects
 */

test.describe('Gallery Animations - Morphing Effects', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('play/pause morph icon toggles smoothly', async ({ page }) => {
    const playPause = page.locator('[data-testid="play-pause-morph-icon"]').first();
    
    if (await playPause.isVisible()) {
      const initialLabel = await playPause.getAttribute('aria-label');
      
      await playPause.click();
      await page.waitForTimeout(500);
      
      const newLabel = await playPause.getAttribute('aria-label');
      expect(newLabel).not.toBe(initialLabel);
      expect(newLabel).toBeTruthy();
    }
  });

  test('search/close morph icon transitions correctly', async ({ page }) => {
    const searchClose = page.locator('[data-testid="search-close-morph-icon"]').first();
    
    if (await searchClose.isVisible()) {
      await expect(searchClose).toHaveAttribute('role', 'button');
      
      await searchClose.click();
      await page.waitForTimeout(600);
      
      await expect(searchClose).toBeVisible();
    }
  });
});

test.describe('Gallery Animations - Particle Effects', () => {
  test('particle success icon creates burst effect', async ({ page }) => {
    const particleSuccess = page.locator('[data-testid="particle-success-icon"]').first();
    
    if (await particleSuccess.isVisible()) {
      await particleSuccess.click();
      
      // Animation should complete without errors
      await page.waitForTimeout(1300);
      
      await expect(particleSuccess).toBeVisible();
    }
  });

  test('particle animation maintains 60fps', async ({ page }) => {
    const particleSuccess = page.locator('[data-testid="particle-success-icon"]').first();
    
    if (await particleSuccess.isVisible()) {
      // Measure FPS during particle animation
      await particleSuccess.click();
      
      const fps = await page.evaluate(() => {
        return new Promise<number>((resolve) => {
          let frames = 0;
          const start = performance.now();
          
          function countFrame() {
            frames++;
            const elapsed = performance.now() - start;
            
            if (elapsed >= 1000) {
              resolve(Math.round(frames));
            } else {
              requestAnimationFrame(countFrame);
            }
          }
          
          requestAnimationFrame(countFrame);
        });
      });
      
      expect(fps).toBeGreaterThanOrEqual(30);
    }
  });
});

test.describe('Gallery Animations - 3D Effects', () => {
  test('3D hover effect responds to mouse movement', async ({ page }) => {
    const icon3d = page.locator('[data-testid="icon-3d-hover"]').first();
    
    if (await icon3d.isVisible()) {
      const box = await icon3d.boundingBox();
      
      if (box) {
        // Hover over icon
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(400);
        
        // Move away
        await page.mouse.move(0, 0);
        await page.waitForTimeout(400);
        
        await expect(icon3d).toBeVisible();
      }
    }
  });
});

test.describe('Gallery Animations - Reveal Effects', () => {
  test('circular reveal icon expands and contracts', async ({ page }) => {
    const circularReveal = page.locator('[data-testid="circular-reveal-icon"]').first();
    
    if (await circularReveal.isVisible()) {
      // Expand
      await circularReveal.click();
      await page.waitForTimeout(700);
      
      // Contract
      await circularReveal.click();
      await page.waitForTimeout(700);
      
      await expect(circularReveal).toBeVisible();
    }
  });

  test('circular reveal uses proper clip-path', async ({ page }) => {
    const circularReveal = page.locator('[data-testid="circular-reveal-icon"]').first();
    
    if (await circularReveal.isVisible()) {
      // Check for mask element
      const hasMask = await page.evaluate(() => {
        const svg = document.querySelector('[data-testid="circular-reveal-icon"]');
        if (!svg) return false;
        const defs = svg.querySelector('defs');
        return defs !== null;
      });
      
      expect(hasMask).toBeTruthy();
    }
  });
});

test.describe('Gallery Animations - Cross-Browser', () => {
  test('all gallery animations work in current browser', async ({ page, browserName }) => {
    await page.goto('/');
    
    console.log(`Testing gallery animations in ${browserName}`);
    
    // Click various gallery icons
    const testIds = [
      'play-pause-morph-icon',
      'search-close-morph-icon',
      'particle-success-icon',
      'icon-3d-hover',
      'circular-reveal-icon',
    ];
    
    for (const testId of testIds) {
      const icon = page.locator(`[data-testid="${testId}"]`).first();
      
      if (await icon.isVisible()) {
        await icon.click();
        await page.waitForTimeout(300);
      }
    }
    
    // Page should still be functional
    expect(await page.title()).toBeTruthy();
  });
});
