


/**
 * Dictionnaire de traduction des chemins d'URL.
 * Associe une clé abstraite (ex: 'apropos') aux chemins réels en FR et EN.
 */
export const pathTranslations = {
  accueil: { fr: "", en: "" },
  apropos: { fr: "/a-propos", en: "/about" },
  evenements: { fr: "/evenements", en: "/events" },
  contact: { fr: "/contact", en: "/contact" },
  recrutement: { fr: "/recrutement", en: "/recruitment" },
} as const;

export type PathKey = keyof typeof pathTranslations;

export const supportedLangs = ["fr", "en"] as const;
export type Lang = (typeof supportedLangs)[number];
export const DEFAULT_LANG: Lang = "fr";

const PATH_SEPARATOR = "/";
const EMPTY_SEGMENT = "";

const normalizeSegment = (segment: string): string =>
  segment.replace(/^\/+/, EMPTY_SEGMENT).replace(/\/+$/, EMPTY_SEGMENT);

/**
 * Récupère le segment d'URL traduit pour une clé et une langue données.
 */
export const getPath = (key: PathKey, lang: Lang): string =>
  pathTranslations[key]?.[lang] ?? key;

const findPathKeyBySegment = (segment: string, lang: Lang): PathKey | null => {
  const normalized = normalizeSegment(segment);

  return (
    (
      Object.entries(pathTranslations) as Array<[PathKey, Record<Lang, string>]>
    ).find(([, value]) => normalizeSegment(value[lang]) === normalized)?.[0] ??
    null
  );
};

/**
 * Extrait la langue de l'URL.
 * Retourne la langue par défaut si non trouvée ou non supportée.
 */
export function getLangFromPath(path: string): Lang {
  const [, potentialLang] = path.split(PATH_SEPARATOR);
  return supportedLangs.includes(potentialLang as Lang)
    ? (potentialLang as Lang)
    : DEFAULT_LANG;
}

export const BASE_URL = "https://insynk.ch";

/**
 * Génère l'URL canonique pour une page donnée.
 */
export function getCanonicalUrl(pathname: string): string {
  const lang = getLangFromPath(pathname);
  const [, , ...rest] = pathname.split(PATH_SEPARATOR);
  const slug = rest.join(PATH_SEPARATOR);
  return `${BASE_URL}/${lang}${slug ? `/${slug}` : EMPTY_SEGMENT}`;
}

export const getPathKeyFromPathname = (
  pathname: string,
  lang: Lang
): PathKey => {
  const [, , firstSlug = EMPTY_SEGMENT] = pathname.split(PATH_SEPARATOR);
  return findPathKeyBySegment(firstSlug, lang) ?? "accueil";
};

/**
 * Construit un chemin localisé vers une langue cible, en conservant la page courante.
 * Gère la traduction des segments d'URL (ex: /fr/a-propos -> /en/about).
 */
export const buildLocalizedPath = (
  pathname: string,
  targetLang: Lang
): string => {
  const segments = pathname.split(PATH_SEPARATOR).filter(Boolean);
  const [maybeLang, ...slugSegments] = segments;
  const currentLang = supportedLangs.includes(maybeLang as Lang)
    ? (maybeLang as Lang)
    : DEFAULT_LANG;

  const [firstSlug, ...restSegments] = slugSegments;
  const matchingKey = findPathKeyBySegment(
    firstSlug ?? EMPTY_SEGMENT,
    currentLang
  );
  const translatedFirstSlug = matchingKey
    ? normalizeSegment(getPath(matchingKey, targetLang))
    : normalizeSegment(firstSlug ?? EMPTY_SEGMENT);

  const nextSegments = [targetLang, translatedFirstSlug, ...restSegments]
    .map(normalizeSegment)
    .filter((segment) => segment.length > 0);

  return `/${nextSegments.join(PATH_SEPARATOR)}`;
};
