import { test, expect } from '@playwright/test';

test.describe('i18n Language Detection & Switching', () => {
  
  test.describe('Path Detection', () => {
    test('should render French content when visiting /fr', async ({ page }) => {
      await page.goto('/fr');
      await expect(page).toHaveURL(/.*\/fr/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
      await expect(page.getByRole('heading', { name: /inSYNK/i, level: 1 })).toBeVisible();
    });

    test('should render English content when visiting /en', async ({ page }) => {
      await page.goto('/en');
      await expect(page).toHaveURL(/.*\/en/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      // Assuming English content has specific text, checking for common elements or specific translations
      // Adjust the text expectation based on actual English content if needed
      await expect(page.getByRole('heading', { name: /inSYNK/i, level: 1 })).toBeVisible();
    });
  });

  test.describe('LocalStorage Detection', () => {
    test.use({ storageState: { cookies: [], origins: [] } }); // Start clean

    test('should redirect to /en when localStorage has i18nextLng=en', async ({ page }) => {
      await page.addInitScript(() => {
        localStorage.setItem('i18nextLng', 'en');
      });
      await page.goto('/');
      await expect(page).toHaveURL(/.*\/en/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    });

    test('should redirect to /fr when localStorage has i18nextLng=fr', async ({ page }) => {
      await page.addInitScript(() => {
        localStorage.setItem('i18nextLng', 'fr');
      });
      await page.goto('/');
      await expect(page).toHaveURL(/.*\/fr/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    });
  });

  test.describe('Cookie Detection', () => {
    test.use({ storageState: { cookies: [], origins: [] } }); // Start clean

    test('should redirect to /en when i18next cookie is en', async ({ context, page }) => {
      await context.addCookies([{
        name: 'i18next',
        value: 'en',
        domain: 'localhost', // Adjust if testing on a different domain
        path: '/',
      }]);
      
      await page.goto('/');
      await expect(page).toHaveURL(/.*\/en/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    });
  });

  test.describe('Language Switching Persistence', () => {
    test('should persist language selection after reload', async ({ page }) => {
      await page.goto('/fr');
      
      // Switch to English
      await page.getByRole('button', { name: /EN/i }).click();
      await expect(page).toHaveURL(/.*\/en/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');

      // Reload
      await page.reload();
      await expect(page).toHaveURL(/.*\/en/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');

      // Verify localStorage
      const lng = await page.evaluate(() => localStorage.getItem('i18nextLng'));
      expect(lng).toBe('en');
    });
  });
});
