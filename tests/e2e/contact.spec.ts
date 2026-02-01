import { test, expect } from '@playwright/test';

test.describe('Contact Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/fr/contact');
  });

  test('should submit form successfully (mocked)', async ({ page }) => {
    // Mock the Formspree request
    await page.route('https://formspree.io/f/*', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true })
      });
    });

    // Fill out the form
    await page.getByLabel(/Nom/i).fill('Test User');
    await page.getByLabel(/Email/i).fill('test@example.com');
    await page.getByLabel(/Message/i).fill('This is a test message for E2E testing.');

    // Submit
    await page.getByRole('button', { name: /Envoyer/i }).click();

    // Verify success message
    await expect(page.getByText(/Votre message a bien été envoyé/i)).toBeVisible();
    
    // Verify form reset (fields should be empty)
    await expect(page.getByLabel(/Nom/i)).toBeEmpty();
    await expect(page.getByLabel(/Email/i)).toBeEmpty();
    await expect(page.getByLabel(/Message/i)).toBeEmpty();
  });

  test('should show validation errors for empty fields', async ({ page }) => {
    // Submit without filling anything
    await page.getByRole('button', { name: /Envoyer/i }).click();

    // Expect error for all fields
    await expect(page.locator('#name-error')).toHaveText(/Ce champ est obligatoire/i);
    await expect(page.locator('#email-error')).toHaveText(/Ce champ est obligatoire/i);
    await expect(page.locator('#message-error')).toHaveText(/Ce champ est obligatoire/i);

    // Fill Name and submit again
    await page.getByLabel(/Nom/i).fill('Test User');
    await page.getByRole('button', { name: /Envoyer/i }).click();
    
    // Expect error for Email and Message only
    await expect(page.locator('#name-error')).not.toBeVisible();
    await expect(page.locator('#email-error')).toHaveText(/Ce champ est obligatoire/i);
    await expect(page.locator('#message-error')).toHaveText(/Ce champ est obligatoire/i); 
  });

  test('should handle server errors (mocked)', async ({ page }) => {
    // Mock a 400 error from Formspree
    await page.route('https://formspree.io/f/*', async route => {
      await route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({ error: "Simulated server error" })
      });
    });

    // Fill out the form
    await page.getByLabel(/Nom/i).fill('Test User');
    await page.getByLabel(/Email/i).fill('test@example.com');
    await page.getByLabel(/Message/i).fill('This is a test message.');

    // Submit
    await page.getByRole('button', { name: /Envoyer/i }).click();

    // Verify error message
    await expect(page.getByText(/Simulated server error/i)).toBeVisible();
  });
});
