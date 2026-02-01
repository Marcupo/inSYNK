import { useContext } from "react";
import { ThemeContext, type ThemeContextValue } from "../context/ThemeContextDefinition";

/**
 * Hook pour utiliser le contexte de thème.
 * @throws Error si utilisé hors d'un ThemeProvider.
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme doit être utilisé à l'intérieur d'un ThemeProvider");
  }
  return context;
}
