import { createContext } from "react";

export type ThemeContextValue = {
  /** Indique si le thème sombre est actif. */
  isDark: boolean;
  /** Vrai lorsque le client a résolu la préférence de thème (stockée ou système). */
  isInitialized: boolean;
  /** Bascule entre le thème clair et sombre. */
  toggleTheme: () => void;
  /** Définit explicitement le thème sombre. */
  setDarkTheme: (isDark: boolean) => void;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
