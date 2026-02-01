import { render, screen, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { ThemeProvider } from '../../src/context/ThemeContext';
import { useTheme } from '../../src/hooks/useTheme';

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock localStorage
const localStorageMock = (function() {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value.toString();
    }),
    clear: vi.fn(() => {
      store = {};
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
  };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('ThemeContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    vi.clearAllMocks();
  });

  it('provides default theme values', () => {
    const TestComponent = () => {
      const { isDark } = useTheme();
      return <div>{isDark ? 'Dark Mode' : 'Light Mode'}</div>;
    };

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByText('Light Mode')).toBeInTheDocument();
  });

  it('toggles theme', () => {
    const TestComponent = () => {
      const { isDark, toggleTheme } = useTheme();
      return (
        <button onClick={toggleTheme}>
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </button>
      );
    };

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Light Mode');

    act(() => {
      button.click();
    });

    expect(button).toHaveTextContent('Dark Mode');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.setItem).toHaveBeenCalledWith('theme', 'dark');

    act(() => {
      button.click();
    });

    expect(button).toHaveTextContent('Light Mode');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.setItem).toHaveBeenCalledWith('theme', 'light');
  });

  it('sets theme explicitly', () => {
    const TestComponent = () => {
      const { setDarkTheme } = useTheme();
      return (
        <button onClick={() => setDarkTheme(true)}>
          Set Dark
        </button>
      );
    };

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    const button = screen.getByRole('button');
    
    act(() => {
      button.click();
    });

    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('initializes from localStorage', () => {
    window.localStorage.getItem = vi.fn(() => 'dark');

    const TestComponent = () => {
      const { isDark } = useTheme();
      return <div>{isDark ? 'Dark Mode' : 'Light Mode'}</div>;
    };

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByText('Dark Mode')).toBeInTheDocument();
  });
});
