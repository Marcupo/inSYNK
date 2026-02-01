import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ThemeContext, type ThemeContextValue } from "./ThemeContextDefinition";

const DARK_CLASS = "dark";
const THEME_STORAGE_KEY = "theme";

const isDarkPreference = (): boolean => {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  const rootHasDarkClass = document.documentElement.classList.contains(DARK_CLASS);
  const storedPreference = window.localStorage.getItem(THEME_STORAGE_KEY);
  const systemPrefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;

  if (storedPreference === "dark") return true;
  if (storedPreference === "light") return false;

  return rootHasDarkClass || systemPrefersDark;
};

const applyThemeToDocument = (isDark: boolean) => {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle(DARK_CLASS, isDark);
};

const persistThemePreference = (isDark: boolean) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
};

type ThemeState = {
  isDark: boolean;
  isInitialized: boolean;
};

/**
 * Fournisseur de contexte pour le thème (clair/sombre).
 * Gère la persistance (localStorage) et la détection des préférences système.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ThemeState>({
    isDark: false,
    isInitialized: false,
  });

  useEffect(() => {
    setState({
      isDark: isDarkPreference(),
      isInitialized: true,
    });
  }, []);

  useEffect(() => {
    if (!state.isInitialized) return;
    applyThemeToDocument(state.isDark);
    persistThemePreference(state.isDark);
  }, [state.isDark, state.isInitialized]);

  const setDarkTheme = useCallback((nextIsDark: boolean) => {
    setState({ isDark: nextIsDark, isInitialized: true });
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ isDark: !prev.isDark, isInitialized: true }));
  }, []);

  const contextValue = useMemo<ThemeContextValue>(
    () => ({
      isDark: state.isDark,
      isInitialized: state.isInitialized,
      setDarkTheme,
      toggleTheme,
    }),
    [setDarkTheme, state.isDark, state.isInitialized, toggleTheme]
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}
