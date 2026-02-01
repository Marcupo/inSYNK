import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import RecentSocials from '../../src/components/RecentSocials';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

// Mock IntersectionObserver
// Mock IntersectionObserver
const mockIntersectionObserver = vi.fn();
mockIntersectionObserver.mockImplementation(function() {
  return {
    observe: () => null,
    unobserve: () => null,
    disconnect: () => null,
  };
});
window.IntersectionObserver = mockIntersectionObserver;

describe('RecentSocials', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('renders the title', () => {
    render(<RecentSocials />);
    expect(screen.getByText('home.recentPostTitle')).toBeInTheDocument();
  });

  it('renders widgets when intersecting', () => {
    // Mock IntersectionObserver to trigger callback immediately
    mockIntersectionObserver.mockImplementation(function(callback) {
      return {
        observe: () => {
          callback([{ isIntersecting: true }]);
        },
        unobserve: () => null,
        disconnect: () => null,
      };
    });

    render(<RecentSocials />);

    expect(screen.getByText('Instagram')).toBeInTheDocument();
    expect(screen.getByText('TikTok')).toBeInTheDocument();
    expect(screen.getByText('YouTube')).toBeInTheDocument();
  });

  it('injects Elfsight script when intersecting', () => {
    const appendSpy = vi.spyOn(document.body, 'appendChild');
    
    // Mock IntersectionObserver to trigger callback immediately
    mockIntersectionObserver.mockImplementation(function(callback) {
      return {
        observe: () => {
          callback([{ isIntersecting: true }]);
        },
        unobserve: () => null,
        disconnect: () => null,
      };
    });

    render(<RecentSocials />);

    expect(appendSpy).toHaveBeenCalled();
    // On vérifie que le script a été ajouté
    const script = appendSpy.mock.calls.find(call => (call[0] as HTMLElement).tagName === 'SCRIPT')?.[0] as HTMLScriptElement;
    expect(script).toBeDefined();
    expect(script.src).toBe('https://static.elfsight.com/platform/platform.js');
  });
});
