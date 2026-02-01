import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import resourcesToBackend from "i18next-resources-to-backend";

/**
 * Configuration i18next pour la gestion multilingue (FR/EN).
 * Utilise le chargement dynamique (lazy loading) et la détection de langue.
 */
i18n
  .use(
    resourcesToBackend((language: string) => {
      if (language === "en" || language === "fr") {
        return import(`./locales/${language}.json`);
      }
      return import("./locales/fr.json");
    })
  )
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "fr",
    supportedLngs: ["fr", "en"],
    // Détection de langue déléguée au plugin, pas de langue forcée par défaut
    // lng: "fr", 
    interpolation: {
      escapeValue: false,
    },
    detection: {
      // Stratégie de détection : URL > LocalStorage > Cookie > Navigateur
      order: ["path", "localStorage", "cookie", "navigator"],
      caches: ["localStorage", "cookie"],
    },
  });

export default i18n;
