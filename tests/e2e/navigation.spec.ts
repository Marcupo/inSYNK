import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should navigate to all main pages', async ({ page }) => {
    // Démarrage sur la page d'accueil
    await page.goto('/fr');
    await expect(page.getByRole('heading', { name: /inSYNK/i, level: 1 })).toBeVisible();

    // Navigation vers À propos
    await page.getByRole('banner').getByRole('link', { name: /À propos/i }).click();
    await expect(page).toHaveURL(/.*\/a-propos/);
    await expect(page.getByRole('heading', { name: /Un groupe uni/i, level: 1 })).toBeVisible();

    // Navigation vers Événements
    await page.getByRole('banner').getByRole('link', { name: /Événements/i }).click();
    await expect(page).toHaveURL(/.*\/evenements/);
    await expect(page.getByRole('heading', { name: /Événements/i, level: 1 })).toBeVisible();

    // Navigation vers Contact
    await page.getByRole('banner').getByRole('link', { name: /Contact/i }).click();
    await expect(page).toHaveURL(/.*\/contact/);
    await expect(page.getByRole('heading', { name: /Contact/i, level: 1 })).toBeVisible();
  });

  test('should switch languages', async ({ page }) => {
    await page.goto('/fr');
    
    // Bascule vers l'anglais
    await page.getByRole('button', { name: /EN/i }).click();
    await expect(page).toHaveURL(/\/en/);
    await expect(page.getByRole('heading', { name: /inSYNK/i, level: 1 })).toBeVisible();

    // Retour au français
    await page.getByRole('button', { name: /FR/i }).click();
    await expect(page).toHaveURL(/\/fr/);
  });
});
