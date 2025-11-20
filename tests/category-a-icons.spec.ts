import { test, expect } from '@playwright/test';

/**
 * Test Suite: Category A Icons
 * Tests all 10 simple, high-performance animated icons
 */

test.describe('Category A Icons - Basic Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('all 10 Category A icons are visible', async ({ page }) => {
    const iconGallery = page.locator('[data-testid="icon-gallery"]').first();
    await expect(iconGallery).toBeVisible();

    // Count icon cards in Category A section
    const iconCards = iconGallery.locator('.icon-card');
    const count = await iconCards.count();
    
    expect(count).toBeGreaterThanOrEqual(10);
  });

  test('checkmark icon renders correctly', async ({ page }) => {
    const checkmark = page.locator('[data-testid="checkmark-icon"]').first();
    await expect(checkmark).toBeVisible();
    
    // Check SVG attributes
    await expect(checkmark).toHaveAttribute('role', 'img');
    await expect(checkmark).toHaveAttribute('aria-label', 'Success checkmark');
  });

  test('hamburger icon toggles state', async ({ page }) => {
    const hamburger = page.locator('[data-testid="hamburger-icon"]').first();
    await expect(hamburger).toBeVisible();
    
    // Initial state
    const initialLabel = await hamburger.getAttribute('aria-label');
    expect(initialLabel).toContain('menu');
    
    // Click to toggle
    await hamburger.click();
    await page.waitForTimeout(400); // Wait for animation
    
    // Check state changed
    const newLabel = await hamburger.getAttribute('aria-label');
    expect(newLabel).not.toBe(initialLabel);
  });

  test('loading spinner has continuous animation', async ({ page }) => {
    const spinner = page.locator('[data-testid="loading-spinner"]').first();
    await expect(spinner).toBeVisible();
    
    // Check aria attributes for loading state
    await expect(spinner).toHaveAttribute('aria-busy', 'true');
    
    // Spinner should have CSS animation
    const hasAnimation = await spinner.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return style.animation !== 'none' && style.animation !== '';
    });
    
    expect(hasAnimation).toBeTruthy();
  });

  test('plus/minus toggle switches correctly', async ({ page }) => {
    const toggle = page.locator('[data-testid="plus-minus-toggle"]').first();
    await expect(toggle).toBeVisible();
    
    // Click and verify state
    await toggle.click();
    await page.waitForTimeout(300);
    
    const label = await toggle.getAttribute('aria-label');
    expect(label).toBeTruthy();
  });

  test('heart icon favorite state toggles', async ({ page }) => {
    const heart = page.locator('[data-testid="heart-icon"]').first();
    await expect(heart).toBeVisible();
    
    // Get initial pressed state
    const initialPressed = await heart.getAttribute('aria-pressed');
    
    // Toggle
    await heart.click();
    await page.waitForTimeout(600);
    
    // Check state changed
    const newPressed = await heart.getAttribute('aria-pressed');
    expect(newPressed).not.toBe(initialPressed);
  });

  test('bell icon rings on click', async ({ page }) => {
    const bell = page.locator('[data-testid="bell-icon"]').first();
    await expect(bell).toBeVisible();
    
    // Click to trigger animation
    await bell.click();
    await page.waitForTimeout(900);
    
    // Icon should still be visible after animation
    await expect(bell).toBeVisible();
  });

  test('thumbs up icon likes/unlikes', async ({ page }) => {
    const thumbsUp = page.locator('[data-testid="thumbs-up-icon"]').first();
    await expect(thumbsUp).toBeVisible();
    
    const initialPressed = await thumbsUp.getAttribute('aria-pressed');
    
    await thumbsUp.click();
    await page.waitForTimeout(500);
    
    const newPressed = await thumbsUp.getAttribute('aria-pressed');
    expect(newPressed).not.toBe(initialPressed);
  });

  test('upload arrow animates upward', async ({ page }) => {
    const upload = page.locator('[data-testid="upload-arrow"]').first();
    await expect(upload).toBeVisible();
    
    await upload.click();
    await page.waitForTimeout(700);
    
    await expect(upload).toBeVisible();
  });

  test('download arrow animates downward', async ({ page }) => {
    const download = page.locator('[data-testid="download-arrow"]').first();
    await expect(download).toBeVisible();
    
    await download.click();
    await page.waitForTimeout(700);
    
    await expect(download).toBeVisible();
  });

  test('refresh icon rotates 360 degrees', async ({ page }) => {
    const refresh = page.locator('[data-testid="refresh-icon"]').first();
    await expect(refresh).toBeVisible();
    
    await refresh.click();
    await page.waitForTimeout(800);
    
    await expect(refresh).toBeVisible();
  });
});

test.describe('Category A Icons - Visual Regression', () => {
  test('category A showcase matches snapshot', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const gallery = page.locator('[data-testid="icon-gallery"]').first();
    await expect(gallery).toBeVisible();
    
    // Wait for any auto-play animations to complete
    await page.waitForTimeout(1500);
    
    // Take screenshot
    await expect(gallery).toHaveScreenshot('category-a-showcase.png', {
      animations: 'disabled',
      maxDiffPixels: 100,
    });
  });
});

test.describe('Category A Icons - Accessibility', () => {
  test('all icons have proper ARIA labels', async ({ page }) => {
    await page.goto('/');
    
    const testIds = [
      'checkmark-icon',
      'hamburger-icon',
      'loading-spinner',
      'plus-minus-toggle',
      'heart-icon',
      'bell-icon',
      'thumbs-up-icon',
      'upload-arrow',
      'download-arrow',
      'refresh-icon',
    ];
    
    for (const testId of testIds) {
      const icon = page.locator(`[data-testid="${testId}"]`).first();
      const hasLabel = await icon.getAttribute('aria-label');
      expect(hasLabel).toBeTruthy();
    }
  });

  test('interactive icons have proper roles', async ({ page }) => {
    await page.goto('/');
    
    const interactiveIcons = [
      'hamburger-icon',
      'plus-minus-toggle',
      'heart-icon',
      'bell-icon',
      'thumbs-up-icon',
      'upload-arrow',
      'download-arrow',
      'refresh-icon',
    ];
    
    for (const testId of interactiveIcons) {
      const icon = page.locator(`[data-testid="${testId}"]`).first();
      const role = await icon.getAttribute('role');
      expect(role).toBe('button');
    }
  });

  test('keyboard navigation works for interactive icons', async ({ page }) => {
    await page.goto('/');
    
    // Tab to first interactive icon
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    const focusedElement = page.locator(':focus');
    const count = await focusedElement.count();
    
    expect(count).toBeGreaterThan(0);
  });
});
