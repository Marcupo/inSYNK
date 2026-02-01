import { useLocation } from "react-router-dom";
import { getLangFromPath, type Lang } from "../helpers/pathTranslations";

/**
 * Hook pour récupérer la langue actuelle depuis l'URL.
 * @returns 'fr' ou 'en'
 */
export function useLang(): Lang {
  const { pathname } = useLocation();
  return getLangFromPath(pathname);
}
