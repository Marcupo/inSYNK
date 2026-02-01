import { renderHook } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { useNavigationEntries } from '@/hooks/useNavigationEntries';
import { MemoryRouter } from 'react-router-dom';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

// Mock pathTranslations
vi.mock('@/helpers/pathTranslations', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...(actual as object),
    useLang: () => 'fr',
    getPath: (key: string) => (key === 'accueil' ? '' : `/${key}`),
  };
});

describe('useNavigationEntries', () => {
  it('returns all navigation items by default', () => {
    const { result } = renderHook(() => useNavigationEntries(), {
      wrapper: ({ children }) => (
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          {children}
        </MemoryRouter>
      ),
    });

    expect(result.current).toHaveLength(4);
    expect(result.current[0].id).toBe('accueil');
    expect(result.current[1].id).toBe('apropos');
  });

  it('filters by placement', () => {
    const { result } = renderHook(() => useNavigationEntries({ placement: 'header' }), {
      wrapper: ({ children }) => (
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          {children}
        </MemoryRouter>
      ),
    });

    expect(result.current).toHaveLength(4); // All items are in header
  });

  it('marks active item correctly', () => {
    const { result } = renderHook(() => useNavigationEntries(), {
      wrapper: ({ children }) => (
        <MemoryRouter
          initialEntries={['/fr/apropos']}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          {children}
        </MemoryRouter>
      ),
    });

    const aproposItem = result.current.find(item => item.id === 'apropos');
    expect(aproposItem?.isActive).toBe(true);
    expect(aproposItem?.ariaCurrent).toBe('page');

    const homeItem = result.current.find(item => item.id === 'accueil');
    expect(homeItem?.isActive).toBe(false);
    expect(homeItem?.ariaCurrent).toBeUndefined();
  });
});
