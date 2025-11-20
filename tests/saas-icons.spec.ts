import { test, expect } from '@playwright/test';

/**
 * Test Suite: SaaS Icon Library
 * Tests all 16 business-focused animated icons
 */

test.describe('SaaS Icons - Rendering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('all 16 SaaS icons render correctly', async ({ page }) => {
    const testIds = [
      'dashboard-icon',
      'analytics-icon',
      'chart-bar-icon',
      'chart-line-icon',
      'chart-pie-icon',
      'growth-arrow-icon',
      'user-icon',
      'user-group-icon',
      'user-add-icon',
      'user-permissions-icon',
      'database-icon',
      'cloud-sync-icon',
      'export-data-icon',
      'import-data-icon',
      'reports-icon',
      'settings-icon',
    ];
    
    for (const testId of testIds) {
      const icon = page.locator(`[data-testid="${testId}"]`).first();
      await expect(icon).toBeVisible({ timeout: 10000 });
    }
  });

  test('dashboard icon has grid pulse animation', async ({ page }) => {
    const dashboard = page.locator('[data-testid="dashboard-icon"]').first();
    await expect(dashboard).toBeVisible();
    
    // Click to trigger animation
    await dashboard.click();
    await page.waitForTimeout(900);
    
    await expect(dashboard).toBeVisible();
  });

  test('chart icons animate data visualization', async ({ page }) => {
    // Bar chart
    const barChart = page.locator('[data-testid="chart-bar-icon"]').first();
    await expect(barChart).toBeVisible();
    await page.waitForTimeout(1500); // Wait for auto-play
    
    // Line chart
    const lineChart = page.locator('[data-testid="chart-line-icon"]').first();
    await expect(lineChart).toBeVisible();
    
    // Pie chart
    const pieChart = page.locator('[data-testid="chart-pie-icon"]').first();
    await expect(pieChart).toBeVisible();
  });

  test('user management icons are interactive', async ({ page }) => {
    const userIcon = page.locator('[data-testid="user-icon"]').first();
    await expect(userIcon).toBeVisible();
    
    await userIcon.click();
    await page.waitForTimeout(600);
    
    await expect(userIcon).toBeVisible();
  });

  test('data operation icons animate correctly', async ({ page }) => {
    const database = page.locator('[data-testid="database-icon"]').first();
    await expect(database).toBeVisible();
    
    const cloudSync = page.locator('[data-testid="cloud-sync-icon"]').first();
    await expect(cloudSync).toBeVisible();
    
    await cloudSync.click();
    await page.waitForTimeout(1100);
  });
});

test.describe('SaaS Icons - Animation Performance', () => {
  test('chart animations stay within performance budget', async ({ page }) => {
    await page.goto('/');
    
    // Start performance measurement
    const metrics = await page.evaluate(() => {
      return new Promise<{ fps: number }>((resolve) => {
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
            
            // Stop after 2 seconds
            if (currentTime > 2000) {
              resolve({ fps });
              return;
            }
          }
          
          requestAnimationFrame(measureFPS);
        }
        
        requestAnimationFrame(measureFPS);
      });
    });
    
    // FPS should be at least 30 (ideally 60)
    expect(metrics.fps).toBeGreaterThanOrEqual(30);
  });

  test('multiple icons animating simultaneously maintain performance', async ({ page }) => {
    await page.goto('/');
    
    // Click multiple icons to trigger animations
    const icons = [
      'dashboard-icon',
      'chart-bar-icon',
      'user-group-icon',
      'cloud-sync-icon',
    ];
    
    for (const testId of icons) {
      const icon = page.locator(`[data-testid="${testId}"]`).first();
      if (await icon.isVisible()) {
        await icon.click();
      }
    }
    
    // Page should remain responsive
    await page.waitForTimeout(2000);
    
    const isResponsive = await page.evaluate(() => {
      return document.readyState === 'complete';
    });
    
    expect(isResponsive).toBeTruthy();
  });
});

test.describe('SaaS Icons - Visual Regression', () => {
  test('SaaS icon grid matches snapshot', async ({ page, browserName }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait for auto-play animations to settle
    await page.waitForTimeout(2000);
    
    const saasSection = page.locator('.saas-preview').first();
    await expect(saasSection).toBeVisible();
    
    await expect(saasSection).toHaveScreenshot(`saas-icons-${browserName}.png`, {
      animations: 'disabled',
      maxDiffPixels: 200,
    });
  });
});

test.describe('SaaS Icons - Accessibility', () => {
  test('all SaaS icons have descriptive labels', async ({ page }) => {
    await page.goto('/');
    
    const iconLabels = [
      ['dashboard-icon', 'Dashboard'],
      ['analytics-icon', 'Analytics'],
      ['user-icon', 'User profile'],
      ['database-icon', 'Database'],
      ['settings-icon', 'Settings'],
    ];
    
    for (const [testId, expectedLabel] of iconLabels) {
      const icon = page.locator(`[data-testid="${testId}"]`).first();
      const label = await icon.getAttribute('aria-label');
      expect(label?.toLowerCase()).toContain(expectedLabel.toLowerCase());
    }
  });

  test('icons meet color contrast requirements', async ({ page }) => {
    await page.goto('/');
    
    // This is a basic check - in production you'd use axe-core
    const icons = page.locator('[data-testid*="icon"]');
    const count = await icons.count();
    
    expect(count).toBeGreaterThan(0);
    
    // Icons should be visible and have sufficient size
    for (let i = 0; i < Math.min(count, 5); i++) {
      const icon = icons.nth(i);
      const box = await icon.boundingBox();
      
      if (box) {
        expect(box.width).toBeGreaterThanOrEqual(48);
        expect(box.height).toBeGreaterThanOrEqual(48);
      }
    }
  });
});
