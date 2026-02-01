import { describe, it, expect } from 'vitest';
import {
  getPath,
  getLangFromPath,
  buildLocalizedPath,
  getPathKeyFromPathname,
} from '@/helpers/pathTranslations';

describe('pathTranslations', () => {
  describe('getPath', () => {
    it('returns correct path for given key and lang', () => {
      expect(getPath('apropos', 'fr')).toBe('/a-propos');
      expect(getPath('apropos', 'en')).toBe('/about');
      expect(getPath('accueil', 'fr')).toBe('');
    });
  });

  describe('getLangFromPath', () => {
    it('extracts language from path', () => {
      expect(getLangFromPath('/fr/some/path')).toBe('fr');
      expect(getLangFromPath('/en/some/path')).toBe('en');
    });

    it('returns default lang if missing or invalid', () => {
      expect(getLangFromPath('/some/path')).toBe('fr');
      expect(getLangFromPath('/de/some/path')).toBe('fr');
    });
  });

  describe('getPathKeyFromPathname', () => {
    it('identifies path key from pathname', () => {
      expect(getPathKeyFromPathname('/fr/a-propos', 'fr')).toBe('apropos');
      expect(getPathKeyFromPathname('/en/about', 'en')).toBe('apropos');
    });

    it('returns accueil for root or unknown paths', () => {
      expect(getPathKeyFromPathname('/fr', 'fr')).toBe('accueil');
      expect(getPathKeyFromPathname('/fr/unknown', 'fr')).toBe('accueil');
    });
  });

  describe('buildLocalizedPath', () => {
    it('builds localized path correctly', () => {
      expect(buildLocalizedPath('/fr/a-propos', 'en')).toBe('/en/about');
      expect(buildLocalizedPath('/en/about', 'fr')).toBe('/fr/a-propos');
    });

    it('handles root path', () => {
      expect(buildLocalizedPath('/fr', 'en')).toBe('/en');
      expect(buildLocalizedPath('/en', 'fr')).toBe('/fr');
    });
  });
});
