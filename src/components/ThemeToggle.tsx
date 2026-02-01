import { useTranslation } from "react-i18next";
import { FaMoon, FaSun } from "react-icons/fa";

import { useTheme } from "@/hooks/useTheme";

/**
 * Bouton de bascule pour le mode sombre/clair.
 * Accessible au clavier et aux lecteurs d'écran.
 */
export default function ThemeToggle() {
  const { t } = useTranslation();
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-label={t("nav.toggleTheme")}
      aria-checked={isDark}
      className="relative inline-flex h-9 w-16 items-center rounded-full transition-colors bg-gray-200 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ring-offset-2 border border-gray-300 dark:border-gray-600 shadow-sm group"
      tabIndex={0}
      >
      {/* Soleil (Mode clair) */}
      <span
        className={`absolute left-1 top-1 flex h-7 w-7 items-center justify-center rounded-full transition-opacity transform will-change-transform duration-200
        ${!isDark ? "" : "bg-transparent text-yellow-400 scale-90 opacity-90"}
        shadow-md z-20
      `}
      >
        <FaSun className="h-5 w-5" aria-hidden="true" />
      </span>
      {/* Lune (Mode sombre) */}
      <span
        className={`absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full transition-opacity transform will-change-transform duration-200
        ${isDark ? "" : "bg-transparent text-gray-900 scale-90"}
        shadow-md z-20
      `}
      >
        <FaMoon className="h-5 w-5" aria-hidden="true" />
      </span>
      {/* Curseur */}
      <span
        className={`absolute top-1 h-7 w-7 rounded-full transition-transform duration-200
          border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg z-30
          ${isDark ? "translate-x-7" : "translate-x-0"}
        `}
        aria-hidden="true"
      />
      {/* Label masqué pour l'accessibilité */}
      <span className="sr-only">
        {isDark ? t("nav.lightMode") : t("nav.darkMode")}
      </span>
    </button>
  );
}
