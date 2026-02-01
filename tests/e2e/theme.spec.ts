import { test, expect } from '@playwright/test';

test.describe('Theme Toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/fr');
  });

  test('should toggle theme between light and dark', async ({ page }) => {
    const toggleButton = page.getByRole('switch', { name: /Changer le thème/i });
    await expect(toggleButton).toBeVisible();

    const html = page.locator('html');

    // Ensure we start in a known state (Light Mode)
    // If it's dark, click to make it light
    const isDarkInitially = await html.getAttribute('class').then(c => c?.includes('dark'));
    if (isDarkInitially) {
      await toggleButton.click();
    }

    // Now we are guaranteed to be in Light Mode
    await expect(html).not.toHaveClass(/dark/);
    await expect(toggleButton).toHaveAttribute('aria-checked', 'false');

    // Click toggle -> Dark Mode
    await toggleButton.click();
    await expect(html).toHaveClass(/dark/);
    await expect(toggleButton).toHaveAttribute('aria-checked', 'true');

    // Click again -> Light Mode
    await toggleButton.click();
    await expect(html).not.toHaveClass(/dark/);
    await expect(toggleButton).toHaveAttribute('aria-checked', 'false');
  });
});
