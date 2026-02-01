import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getPath, PathKey } from "../helpers/pathTranslations";
import { useLang } from "./useLang";

export type NavigationPlacement = "header" | "footer";

export interface NavigationItem {
  id: PathKey;
  labelKey: `nav.${PathKey}`;
  placements: readonly NavigationPlacement[];
}

export interface NavigationEntry {
  id: PathKey;
  label: string;
  to: string;
  isActive: boolean;
  ariaCurrent: "page" | undefined;
}

/**
 * Configuration des éléments de navigation.
 * Définit l'ID, la clé de traduction et les emplacements d'affichage (header/footer).
 */
export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  {
    id: "accueil",
    labelKey: "nav.accueil",
    placements: ["header", "footer"],
  },
  {
    id: "apropos",
    labelKey: "nav.apropos",
    placements: ["header", "footer"],
  },
  {
    id: "evenements",
    labelKey: "nav.evenements",
    placements: ["header", "footer"],
  },
  {
    id: "contact",
    labelKey: "nav.contact",
    placements: ["header", "footer"],
  },
];

const normalizePath = (value: string): string => {
  if (!value || value === "/") {
    return "/";
  }

  return value.replace(/\/+$/, "");
};

/**
 * Hook pour générer les entrées de navigation actives.
 * Calcule l'état actif (isActive) en fonction de l'URL courante et de la langue.
 */
export function useNavigationEntries(
  options: { placement?: NavigationPlacement } = {}
): readonly NavigationEntry[] {
  const { placement } = options;
  const { pathname } = useLocation();
  const lang = useLang();
  const { t } = useTranslation();

  return useMemo(() => {
    const normalizedPathname = normalizePath(pathname);

    const items = placement
      ? NAVIGATION_ITEMS.filter((item) => item.placements.includes(placement))
      : NAVIGATION_ITEMS;

    return items.map<NavigationEntry>((item) => {
      const to = `/${lang}${getPath(item.id, lang)}`;
      const normalizedTo = normalizePath(to);
      const isActive = normalizedPathname === normalizedTo;

      return {
        id: item.id,
        label: t(item.labelKey),
        to,
        isActive,
        ariaCurrent: isActive ? "page" : undefined,
      };
    });
  }, [placement, lang, pathname, t]);
}
