import { Navigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { supportedLangs, DEFAULT_LANG, type Lang } from "@/helpers/pathTranslations";

export const RootRedirect = () => {
  const { i18n } = useTranslation();
  const { search } = useLocation();
  
  // Récupère la meilleure langue disponible
  // i18n.languages contient la liste des langues détectées par ordre de préférence
  // On cherche la première qui est supportée
  const detectedLang = (i18n.languages || [])
    .find((l) => supportedLangs.includes(l as Lang)) as Lang;

  // Si aucune langue supportée n'est trouvée, on utilise la langue actuelle ou par défaut
  const targetLang = detectedLang || (supportedLangs.includes(i18n.language as Lang) ? i18n.language : DEFAULT_LANG);
  
  return <Navigate to={`/${targetLang}${search}`} replace />;
};
