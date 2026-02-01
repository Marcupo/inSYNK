import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Contact from '../../src/pages/Contact';
import fs from 'fs';
import path from 'path';
import faqData from '../../src/data/faq.json';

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

// Mock de ContactForm
vi.mock('../../src/components/ContactForm', () => ({
  default: () => <div data-testid="contact-form">Contact Form</div>,
}));

// Mock de Seo
vi.mock('../../src/components/Seo', () => ({
  default: () => <div data-testid="seo">Seo</div>,
}));

describe('Contact Page', () => {
  it('renders hero section', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Contact />
      </MemoryRouter>
    );
    
    expect(screen.getByText(getTranslation('contact.title'))).toBeInTheDocument();
    expect(screen.getByText(getTranslation('contact.desc'))).toBeInTheDocument();
  });

  it('renders services section', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Contact />
      </MemoryRouter>
    );
    
    expect(screen.getByText(getTranslation('contact.bookingTitle'))).toBeInTheDocument();
    expect(screen.getByText(getTranslation('contact.services.show'))).toBeInTheDocument();
  });

  it('renders contact form', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Contact />
      </MemoryRouter>
    );
    
    expect(screen.getByTestId('contact-form')).toBeInTheDocument();
  });

  it('renders FAQ section', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Contact />
      </MemoryRouter>
    );
    
    expect(screen.getByText('FAQ')).toBeInTheDocument();
    // Vérification de la présence de la FAQ
    // Vérification de la présence de la FAQ via le texte de la première question
    const firstQuestion = faqData.fr[0].question;
    expect(screen.getByText(firstQuestion)).toBeInTheDocument();
  });

  it('renders meta info', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Contact />
      </MemoryRouter>
    );
    
    expect(screen.getByText(getTranslation('contact.meta.title'))).toBeInTheDocument();
    expect(screen.getByText(getTranslation('contact.meta.location'))).toBeInTheDocument();
  });
});
