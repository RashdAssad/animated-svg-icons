import { test, expect } from '@playwright/test';

/**
 * Example Test Suite for Animated Icons
 * Demonstrates visual regression testing and performance monitoring
 */

test.describe('Animated Icons - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the main page before each test
    await page.goto('/');
  });

  test('homepage loads successfully', async ({ page }) => {
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
    
    // Check title
    await expect(page).toHaveTitle(/Animated SVG Icons/i);
    
    // Take baseline screenshot
    await expect(page).toHaveScreenshot('homepage.png', {
      fullPage: true,
      animations: 'disabled', // Disable animations for consistent screenshots
    });
  });

  test('icon gallery is visible', async ({ page }) => {
    // Wait for gallery to load
    const gallery = page.locator('[data-testid="icon-gallery"]').first();
    await expect(gallery).toBeVisible({ timeout: 5000 });
    
    // Screenshot of the gallery
    await expect(gallery).toHaveScreenshot('icon-gallery.png');
  });
});

test.describe('Animation Performance', () => {
  test('animations run at acceptable FPS', async ({ page }) => {
    await page.goto('/');
    
    // Measure performance
    const performanceMetrics = await page.evaluate(() => {
      return new Promise<{
        fps: number;
        memoryUsage?: number;
      }>((resolve) => {
        let frameCount = 0;
        let lastTime = performance.now();
        let fps = 60;
        
        function measureFPS() {
          frameCount++;
          const currentTime = performance.now();
          const elapsed = currentTime - lastTime;
          
          if (elapsed >= 1000) {
            fps = Math.round((frameCount * 1000) / elapsed);
            frameCount = 0;
            lastTime = currentTime;
            
            // Stop after 3 seconds
            if (currentTime > 3000) {
              // @ts-ignore
              const memory = performance.memory?.usedJSHeapSize;
              resolve({ fps, memoryUsage: memory });
              return;
            }
          }
          
          requestAnimationFrame(measureFPS);
        }
        
        requestAnimationFrame(measureFPS);
      });
    });
    
    // Assert FPS is acceptable (at least 30fps, ideally 60)
    expect(performanceMetrics.fps).toBeGreaterThanOrEqual(30);
    
    console.log('Performance Metrics:', performanceMetrics);
  });

  test('page loads within performance budget', async ({ page }) => {
    // Start measuring
    await page.goto('/', { waitUntil: 'networkidle' });
    
    // Get performance metrics
    const metrics = await page.evaluate(() => {
      const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return {
        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
        loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
        domInteractive: perfData.domInteractive - perfData.fetchStart,
      };
    });
    
    // Performance budgets
    expect(metrics.domInteractive).toBeLessThan(2000); // 2s for interactive
    expect(metrics.loadComplete).toBeLessThan(3000); // 3s for complete load
    
    console.log('Load Metrics:', metrics);
  });
});

test.describe('Icon Interactions', () => {
  test('clicking icon triggers animation', async ({ page }) => {
    await page.goto('/');
    
    // Find first animated icon
    const icon = page.locator('[data-testid="animated-icon"]').first();
    await expect(icon).toBeVisible();
    
    // Click to trigger animation
    await icon.click();
    
    // Wait for animation to complete (adjust timeout as needed)
    await page.waitForTimeout(1000);
    
    // Take screenshot after animation
    await expect(icon).toHaveScreenshot('icon-after-click.png');
  });

  test('hover effect works correctly', async ({ page }) => {
    await page.goto('/');
    
    const icon = page.locator('[data-testid="hoverable-icon"]').first();
    
    // Screenshot before hover
    await expect(icon).toHaveScreenshot('icon-before-hover.png');
    
    // Hover over icon
    await icon.hover();
    await page.waitForTimeout(500); // Wait for hover animation
    
    // Screenshot after hover
    await expect(icon).toHaveScreenshot('icon-after-hover.png');
  });
});

test.describe('Accessibility', () => {
  test('icons have proper ARIA labels', async ({ page }) => {
    await page.goto('/');
    
    // Check that icons have accessible labels
    const icons = page.locator('svg[role="img"]');
    const count = await icons.count();
    
    expect(count).toBeGreaterThan(0);
    
    // Check first icon has aria-label or title
    const firstIcon = icons.first();
    const hasAriaLabel = await firstIcon.getAttribute('aria-label');
    const hasTitle = await firstIcon.locator('title').count();
    
    expect(hasAriaLabel || hasTitle > 0).toBeTruthy();
  });

  test('keyboard navigation works', async ({ page }) => {
    await page.goto('/');
    
    // Tab through interactive elements
    await page.keyboard.press('Tab');
    
    // Check that an element is focused
    const focusedElement = await page.locator(':focus').count();
    expect(focusedElement).toBe(1);
  });
});

test.describe('Cross-Browser Compatibility', () => {
  test('icons render consistently across browsers', async ({ page, browserName }) => {
    await page.goto('/');
    
    // Wait for icons to load
    await page.waitForLoadState('networkidle');
    
    // Take screenshot with browser name in filename
    await expect(page).toHaveScreenshot(`homepage-${browserName}.png`, {
      fullPage: true,
      animations: 'disabled',
    });
  });
});
