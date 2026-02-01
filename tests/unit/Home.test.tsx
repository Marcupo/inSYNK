import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Home from '../../src/pages/Home';
import fs from 'fs';
import path from 'path';

const fr = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../src/locales/fr.json'), 'utf-8'));

type NestedStringMap = { [key: string]: string | NestedStringMap };
const frTyped = fr as NestedStringMap;

// Utilitaire pour récupérer une valeur imbriquée
const getTranslation = (key: string) => {
  const keys = key.split('.');
  let value: string | NestedStringMap | undefined = frTyped;
  for (const k of keys) {
    if (typeof value === 'object' && value !== null) {
      value = value[k];
    } else {
      return key;
    }
  }
  return typeof value === 'string' ? value : key;
};

// Mock de react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => getTranslation(key),
  }),
}));

// Mock de pathTranslations
vi.mock('@/helpers/pathTranslations', () => ({
  BASE_URL: 'http://localhost',
  getPath: (key: string) => key,
}));

vi.mock('@/hooks/useLang', () => ({
  useLang: () => 'fr',
}));

// Mock de RecentSocials pour éviter les problèmes avec IntersectionObserver
vi.mock('../../src/components/RecentSocials', () => ({
  default: () => <div data-testid="recent-socials">Recent Socials</div>,
}));

// Mock de YouTubeLite
vi.mock('../../src/components/YouTubeLite', () => ({
  default: () => <div data-testid="youtube-lite">YouTube Lite</div>,
}));

// Mock de Seo
vi.mock('../../src/components/Seo', () => ({
  default: () => <div data-testid="seo">Seo</div>,
}));

describe('Home Page', () => {
  it('renders hero section', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Home />
      </MemoryRouter>
    );
    
    expect(screen.getByText(getTranslation('home.heroTitle'))).toBeInTheDocument();
    expect(screen.getByText(getTranslation('home.heroSubtitle'))).toBeInTheDocument();
    expect(screen.getAllByText(getTranslation('home.bookingButton'))[0]).toBeInTheDocument();
  });

  it('renders intro section', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Home />
      </MemoryRouter>
    );
    
    expect(screen.getByText(getTranslation('home.introH1'))).toBeInTheDocument();
    expect(screen.getByText(getTranslation('home.introH2'))).toBeInTheDocument();
  });

  it('renders video section', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Home />
      </MemoryRouter>
    );
    
    expect(screen.getByText(getTranslation('home.videoTitle'))).toBeInTheDocument();
    expect(screen.getByTestId('youtube-lite')).toBeInTheDocument();
  });

  it('renders strengths section', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Home />
      </MemoryRouter>
    );
    
    expect(screen.getByText(getTranslation('home.strengthsTitle'))).toBeInTheDocument();
    // Vérification de la présence d'au moins un élément "point fort"
    expect(screen.getByText(getTranslation('home.strengths.0.title'))).toBeInTheDocument();
  });

  it('renders members section', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Home />
      </MemoryRouter>
    );
    
    expect(screen.getByText(getTranslation('home.aboutTitle'))).toBeInTheDocument();
  });
});
