import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pathTranslations, supportedLangs, type Lang } from '../../src/helpers/pathTranslations';

test.describe('Accessibility', () => {
  // 1. Test all localized routes
  for (const lang of supportedLangs) {
    for (const [key, paths] of Object.entries(pathTranslations)) {
      const route = paths[lang as Lang];
      // Skip empty routes if any (though pathTranslations seems to have values for all)
      // Home page is empty string in pathTranslations, so we handle it
      const url = route === '' ? `/${lang}` : `/${lang}${route}`;

      test(`should not have a11y issues on ${key} page (${lang})`, async ({ page }) => {
        await page.goto(url);
        await page.waitForLoadState('networkidle');
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations).toEqual([]);
      });
    }
  }

  // 2. Test Mobile Menu (Modal)
  test('should not have a11y issues in Mobile Menu', async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/fr');
    await page.waitForLoadState('networkidle');

    // Open mobile menu
    await page.getByLabel('Ouvrir le menu').click();
    await expect(page.getByRole('navigation', { name: 'Menu mobile' })).toBeVisible();

    // Scan for a11y issues
    const results = await new AxeBuilder({ page })
      .include('nav[aria-label="Menu mobile"]') // Target the mobile menu specifically using the French label
      .analyze();
    
    // Note: Scanning the whole page while modal is open is also good to check for background inertness if implemented,
    // but here we focus on the menu itself or general state.
    expect(results.violations).toEqual([]);
  });

  // 3. Test Accordions (Contact Page)
  test('should not have a11y issues in Accordions (Contact page)', async ({ page }) => {
    await page.goto('/fr/contact');
    await page.waitForLoadState('networkidle');

    // Find the first summary element (accordion trigger) and click it
    // Assuming standard <details> and <summary> tags are used
    const summary = page.locator('summary').first();
    
    // Check if any accordion exists before trying to click
    if (await summary.count() > 0) {
      await summary.click();
      // Wait for expansion if there's animation, or just a small tick
      await page.waitForTimeout(500); 
      
      const results = await new AxeBuilder({ page })
        .include('details[open]') // Focus scan on the open accordion
        .analyze();

      expect(results.violations).toEqual([]);
    } else {
      console.log('No accordions found on Contact page, skipping accordion a11y test.');
    }
  });
});
