import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { BASE_URL } from "@/helpers/pathTranslations";
import { useLang } from "@/hooks/useLang";
import { useEffect } from "react";
import Seo from "../components/Seo";
import { ThemeProvider } from "../context/ThemeContext";

/**
 * Page 404 personnalisée.
 * Affiche un message d'erreur convivial et des liens de redirection.
 */
export default function Page404() {
  const { pathname } = useLocation();
  const lang = useLang();
  const { t, i18n } = useTranslation();

  const fullUrl = `${BASE_URL}${pathname}`;

  useEffect(() => {
    i18n.changeLanguage(lang);
  }, [lang, i18n]);

  return (
    <ThemeProvider>
      <Seo
        title={t("seo.notFoundTitle")}
        description={t("seo.notFoundDescription")}
        url={fullUrl}
        image="/og-image.jpg"
        canonical={fullUrl}
        robots="noindex, nofollow"
      />

      <div className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow container mx-auto px-4 py-12 flex flex-col items-center justify-center text-center min-h-[60vh]">
          <h1 className="text-6xl font-extrabold text-primary animate-bounce mb-4">
            404
          </h1>

          <p className="text-xl text-gray-800 dark:text-gray-100 mb-4 max-w-xl">
            {t("notFound.message")}
          </p>

          <p className="text-md text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
            {t("notFound.subtext")}
          </p>

          <Link
            to={`/${lang}`}
            className="bg-primary text-white py-3 px-6 rounded-lg shadow transition hover:bg-red-700"
          >
            {t("notFound.homeButton")}
          </Link>

          <div className="mt-10">
            <p className="mb-2 text-sm text-gray-600 dark:text-gray-300">
              {t("notFound.followUs")}
            </p>
            <div className="flex justify-center gap-6 text-2xl">
              <a
                href="https://www.instagram.com/insynk_official/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 hover:scale-110 transition"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.tiktok.com/@insynkofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black dark:text-white hover:scale-110 transition"
                aria-label="TikTok"
              >
                <FaTiktok />
              </a>
              <a
                href="https://www.youtube.com/@insynk.official"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-600 hover:scale-110 transition"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
