import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frPath = path.resolve(__dirname, '../../src/locales/fr.json');
const enPath = path.resolve(__dirname, '../../src/locales/en.json');

const fr = JSON.parse(fs.readFileSync(frPath, 'utf-8'));
const en = JSON.parse(fs.readFileSync(enPath, 'utf-8'));

const locales = { fr, en };

test.describe('English Pages', () => {
  test.use({ locale: 'en-US' });

  const pages = [
    { path: '/', lang: 'en', titleKey: 'homeTitle', context: 'seo' },
    { path: '/en', lang: 'en', titleKey: 'homeTitle', context: 'seo' },
    { path: '/en/about', lang: 'en', titleKey: 'membersTitle', context: 'seo' },
    { path: '/en/events', lang: 'en', titleKey: 'eventsTitle', context: 'seo' },
    { path: '/en/contact', lang: 'en', titleKey: 'contactTitle', context: 'seo' },
  ];

  for (const { path, lang, titleKey, context } of pages) {
    test(`should load ${path} with correct title`, async ({ page }) => {
      const localeData = locales[lang as keyof typeof locales];
      const expectedTitle = localeData[context][titleKey];

      await page.goto(path);
      await expect(page).toHaveTitle(expectedTitle);
    });
  }
});

test.describe('French Pages', () => {
  test.use({ locale: 'fr-FR' });

  const pages = [
    { path: '/', lang: 'fr', titleKey: 'homeTitle', context: 'seo' },
    { path: '/fr', lang: 'fr', titleKey: 'homeTitle', context: 'seo' },
    { path: '/fr/a-propos', lang: 'fr', titleKey: 'membersTitle', context: 'seo' },
    { path: '/fr/evenements', lang: 'fr', titleKey: 'eventsTitle', context: 'seo' },
    { path: '/fr/contact', lang: 'fr', titleKey: 'contactTitle', context: 'seo' },
  ];

  for (const { path, lang, titleKey, context } of pages) {
    test(`should load ${path} with correct title`, async ({ page }) => {
      const localeData = locales[lang as keyof typeof locales];
      const expectedTitle = localeData[context][titleKey];

      await page.goto(path);
      await expect(page).toHaveTitle(expectedTitle);
    });
  }
});
