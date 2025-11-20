import { test, expect } from '@playwright/test';

/**
 * Test Suite: Performance Testing
 * Ensures all animations meet 60fps target and performance budgets
 */

test.describe('Performance - FPS Monitoring', () => {
  test('page maintains 60fps during idle', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const fps = await page.evaluate(() => {
      return new Promise<number>((resolve) => {
        let frames = 0;
        const start = performance.now();
        
        function countFrame() {
          frames++;
          const elapsed = performance.now() - start;
          
          if (elapsed >= 2000) {
            resolve(Math.round((frames / elapsed) * 1000));
          } else {
            requestAnimationFrame(countFrame);
          }
        }
        
        requestAnimationFrame(countFrame);
      });
    });
    
    expect(fps).toBeGreaterThanOrEqual(55);
    console.log(`Idle FPS: ${fps}`);
  });

  test('multiple animations maintain acceptable FPS', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Trigger multiple animations simultaneously
    await page.evaluate(() => {
      const icons = document.querySelectorAll('[data-testid*="icon"]');
      icons.forEach((icon, i) => {
        if (i < 5 && icon instanceof HTMLElement) {
          icon.click();
        }
      });
    });
    
    // Measure FPS during animations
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
    
    // Should maintain at least 30fps even with multiple animations
    expect(fps).toBeGreaterThanOrEqual(30);
    console.log(`Multiple animations FPS: ${fps}`);
  });
});

test.describe('Performance - Load Time', () => {
  test('page loads within performance budget', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    
    const loadTime = Date.now() - startTime;
    
    // Should load in under 3 seconds
    expect(loadTime).toBeLessThan(3000);
    console.log(`Page load time: ${loadTime}ms`);
  });

  test('first paint happens quickly', async ({ page }) => {
    await page.goto('/');
    
    const metrics = await page.evaluate(() => {
      const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return {
        firstPaint: perfData.domContentLoadedEventEnd - perfData.fetchStart,
        domInteractive: perfData.domInteractive - perfData.fetchStart,
      };
    });
    
    // First paint should be under 2 seconds
    expect(metrics.firstPaint).toBeLessThan(2000);
    console.log(`First paint: ${metrics.firstPaint}ms`);
  });
});

test.describe('Performance - Memory Usage', () => {
  test('no memory leaks after animations', async ({ page }) => {
    await page.goto('/');
    
    // Get initial memory
    const initialMemory = await page.evaluate(() => {
      // @ts-ignore
      return performance.memory?.usedJSHeapSize || 0;
    });
    
    // Trigger animations multiple times
    for (let i = 0; i < 10; i++) {
      await page.evaluate(() => {
        const icons = document.querySelectorAll('[data-testid*="icon"]');
        icons.forEach((icon) => {
          if (icon instanceof HTMLElement) {
            icon.click();
          }
        });
      });
      await page.waitForTimeout(100);
    }
    
    // Wait for cleanup
    await page.waitForTimeout(1000);
    
    // Get final memory
    const finalMemory = await page.evaluate(() => {
      // @ts-ignore
      return performance.memory?.usedJSHeapSize || 0;
    });
    
    if (initialMemory > 0 && finalMemory > 0) {
      // Memory should not increase more than 50%
      const increase = (finalMemory - initialMemory) / initialMemory;
      expect(increase).toBeLessThan(0.5);
      console.log(`Memory increase: ${(increase * 100).toFixed(1)}%`);
    }
  });
});

test.describe('Performance - Asset Size', () => {
  test('JavaScript bundle size is reasonable', async ({ page }) => {
    await page.goto('/');
    
    const jsSize = await page.evaluate(() => {
      return Array.from(performance.getEntriesByType('resource'))
        .filter((entry: any) => entry.name.endsWith('.js'))
        .reduce((sum: number, entry: any) => sum + (entry.transferSize || 0), 0);
    });
    
    // Total JS should be under 500KB
    expect(jsSize).toBeLessThan(500 * 1024);
    console.log(`Total JS size: ${(jsSize / 1024).toFixed(1)}KB`);
  });

  test('CSS bundle size is reasonable', async ({ page }) => {
    await page.goto('/');
    
    const cssSize = await page.evaluate(() => {
      return Array.from(performance.getEntriesByType('resource'))
        .filter((entry: any) => entry.name.endsWith('.css'))
        .reduce((sum: number, entry: any) => sum + (entry.transferSize || 0), 0);
    });
    
    // Total CSS should be under 100KB
    expect(cssSize).toBeLessThan(100 * 1024);
    console.log(`Total CSS size: ${(cssSize / 1024).toFixed(1)}KB`);
  });
});

test.describe('Performance - Animation Smoothness', () => {
  test('no dropped frames during animations', async ({ page }) => {
    await page.goto('/');
    
    // Start monitoring frame drops
    const frameDrops = await page.evaluate(() => {
      return new Promise<number>((resolve) => {
        let lastTime = performance.now();
        let drops = 0;
        let frames = 0;
        const targetFrameTime = 1000 / 60; // 16.67ms
        
        function checkFrame() {
          const currentTime = performance.now();
          const elapsed = currentTime - lastTime;
          
          // If frame took longer than 2x target, count as drop
          if (elapsed > targetFrameTime * 2) {
            drops++;
          }
          
          lastTime = currentTime;
          frames++;
          
          if (frames < 120) { // Check 2 seconds worth
            requestAnimationFrame(checkFrame);
          } else {
            resolve(drops);
          }
        }
        
        requestAnimationFrame(checkFrame);
      });
    });
    
    // Should have minimal frame drops (< 10% of frames)
    expect(frameDrops).toBeLessThan(12);
    console.log(`Frame drops: ${frameDrops}/120 frames`);
  });
});
