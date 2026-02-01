import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import { useLang } from "@/hooks/useLang";
import { useNavigationEntries } from "@/hooks/useNavigationEntries";

/**
 * Pied de page principal de l'application.
 * Contient le logo, la navigation, les liens sociaux et le copyright.
 */
export default function Footer() {
  const { t } = useTranslation();
  const lang = useLang();
  const year = new Date().getFullYear();
  const navigationEntries = useNavigationEntries({ placement: "footer" });

  return (
    <footer className="bg-gray-100 dark:bg-black text-gray-700 dark:text-gray-300 px-6 py-8 border-t border-gray-200 dark:border-gray-800 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between md:gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-2 md:basis-1/3">
          <Link
            to={`/${lang}`}
            aria-label={t("nav.accueil")}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <img
              src="/logo.webp"
              alt={t("nav.logoAlt")}
              className="h-9 w-auto aspect-square mx-auto md:mx-0 object-contain dark:hidden"
              loading="lazy"
              decoding="async"
              width={36}
              height={36}
            />
            <img
              src="/logod.webp"
              alt={t("nav.logoAlt")}
              className="hidden h-9 w-auto aspect-square mx-auto md:mx-0 object-contain dark:block"
              loading="lazy"
              decoding="async"
              width={36}
              height={36}
            />
          </Link>
          <p className="max-w-xs leading-snug text-gray-600 dark:text-gray-300">
            {t("footer.tagline")}
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start md:text-center md:basis-1/3 mt-8 md:mt-0">
          <p className="font-semibold mb-2 md:text-center md:mx-auto">
            {t("footer.navigation")}
          </p>
          <nav className="w-full" aria-label={t("aria.footerNav")}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 w-full justify-center md:justify-start">
              {navigationEntries.map((entry) => (
                <li key={entry.id} className="text-center">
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
          </nav>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3 md:basis-1/3 mt-8 md:mt-0">
          <p className="font-semibold">{t("footer.follow")}</p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {t("footer.socialText")}
          </p>
          <div className="flex gap-4 text-xl">
            <a
              href="https://www.instagram.com/insynk_official/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition rounded-sm"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.tiktok.com/@insynkofficial"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition rounded-sm"
            >
              <FaTiktok />
            </a>
            <a
              href="https://www.youtube.com/@insynk.official"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition rounded-sm"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center text-xs text-gray-600 dark:text-gray-400">
        &copy; {year} inSYNK. {t("footer.rights")}
      </div>
    </footer>
  );
}
