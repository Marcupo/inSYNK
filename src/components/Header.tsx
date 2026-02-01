import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useState, useRef, useId } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { HiMenu, HiX } from "react-icons/hi";
import { useLang } from "@/hooks/useLang";
import { useTheme } from "@/hooks/useTheme";
import { useNavigationEntries } from "@/hooks/useNavigationEntries";

/**
 * En-tête principal de l'application.
 * Gère la navigation (bureau et mobile), le changement de langue et le thème.
 * Inclut une gestion accessible du menu mobile (focus trap, fermeture sur échap/clic extérieur).
 */
export default function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const lang = useLang();
  const navigationEntries = useNavigationEntries({ placement: "header" });
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuId = useId();
  const { isDark } = useTheme();

  useEffect(() => {
    if (open) {
      const firstLink =
        mobileNavRef.current?.querySelector<HTMLAnchorElement>("a");
      firstLink?.focus();
    } else {
      toggleRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        open &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white/80 dark:bg-black/70 backdrop-blur border-b border-gray-200 dark:border-gray-700 shadow-sm transition-colors"
    >
      <div className="max-w-7xl mx-6 flex justify-between items-center md:mx-auto py-3 md:pl-8 md:pr-4">
        <Link
          to={`/${lang}`}
          aria-label={t("nav.accueil")}
          className=" focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-alt rounded-sm"
        >
          <img
            src="/logo.webp"
            alt={t("nav.logoAlt")}
            className="h-10 w-auto aspect-square object-contain dark:hidden md:h-12 lg:h-16 lg:ml-12"
            loading={isDark ? "lazy" : "eager"}
            fetchPriority={isDark ? "low" : "high"}
            width={40}
            height={40}
          />
          <img
            src="/logod.webp"
            alt={t("nav.logoAlt")}
            className="hidden h-10 w-auto aspect-square object-contain dark:block md:h-12 lg:h-16 lg:ml-12"
            loading={isDark ? "eager" : "lazy"}
            fetchPriority={isDark ? "high" : "low"}
            width={40}
            height={40}
          />
        </Link>

        <nav
          className="hidden md:flex items-center gap-6 text-base font-semibold text-gray-800 dark:text-gray-100"
          aria-label={t("aria.headerDesktop")}
        >
          <ul className="flex items-center gap-6">
            {navigationEntries.map((entry) => (
              <li key={entry.id}>
                <Link
                  to={entry.to}
                  aria-current={entry.ariaCurrent}
                  className={`transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-alt rounded-sm ${
                    entry.isActive
                      ? "text-primary-alt dark:text-primary-dark font-semibold"
                      : "hover:text-primary-alt dark:hover:text-primary-dark"
                  }`}
                >
                  {entry.label}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
          <ThemeToggle />
        </nav>

        <div className="md:hidden flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            className="text-gray-800 dark:text-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-alt rounded-sm"
            onClick={() => setOpen(!open)}
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={open}
            aria-controls={mobileMenuId}
            aria-haspopup="true"
            ref={toggleRef}
          >
            {open ? (
              <HiX className="text-2xl" />
            ) : (
              <HiMenu className="text-2xl" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id={mobileMenuId}
          ref={mobileNavRef}
          className="md:hidden px-4 pb-4 space-y-2 bg-white dark:bg-black text-base font-medium text-gray-800 dark:text-white transition"
          aria-label={t("aria.headerMobile")}
        >
          <ul className="space-y-2">
            {navigationEntries.map((entry) => (
              <li key={entry.id}>
                <Link
                  to={entry.to}
                  aria-current={entry.ariaCurrent}
                  className={`block py-2 border-b border-gray-200 dark:border-gray-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-alt rounded-sm ${
                    entry.isActive
                      ? "text-primary-alt dark:text-primary-dark font-semibold"
                      : "hover:text-primary-alt dark:hover:text-primary-dark"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {entry.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-2 flex items-center gap-4">
            <ThemeToggle />
          </div>
        </nav>
      )}
    </header>
  );
}

