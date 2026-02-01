import { test, expect } from '@playwright/test';

test.describe('Events Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/fr/evenements');
  });

  test('should display upcoming and past events sections', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /Événements à venir/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Événements passés/i })).toBeVisible();
  });

  test('should toggle sort order for upcoming events', async ({ page }) => {
    // Initial state: Sort by closest date (default)
    const sortButton = page.getByRole('button', { name: /Trier les événements à venir par date/i });
    await expect(sortButton).toBeVisible();
    await expect(sortButton).toHaveAttribute('aria-pressed', 'false');

    // Click to reverse order
    await sortButton.click();
    
    // Check button state changes
    await expect(sortButton).toHaveAttribute('aria-pressed', 'true');
    
    // Click again to revert
    await sortButton.click();
    await expect(sortButton).toHaveAttribute('aria-pressed', 'false');
  });

  test('should toggle sort order for past events', async ({ page }) => {
    // Initial state: Sort by newest date (default)
    const sortButton = page.getByRole('button', { name: /Trier les événements passés par date/i });
    await expect(sortButton).toBeVisible();
    await expect(sortButton).toHaveAttribute('aria-pressed', 'false');

    // Click to reverse order
    await sortButton.click();

    // Check button state changes
    await expect(sortButton).toHaveAttribute('aria-pressed', 'true');

    // Click again to revert
    await sortButton.click();
    await expect(sortButton).toHaveAttribute('aria-pressed', 'false');
  });
});
