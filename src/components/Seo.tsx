import { useLocation } from "react-router-dom";
import { Head } from "vite-react-ssg";
import {
  getCanonicalUrl,
  BASE_URL,
  PathKey,
  getPath,
  pathTranslations,
} from "@/helpers/pathTranslations";
import { useLang } from "@/hooks/useLang";

type SeoProps = {
  title: string;
  description: string;
  url: string;
  image: string;
  canonical?: string;
  robots?: string;
  keywords?: string; // GEO Optimization: Explicit keywords support
};

/**
 * Composant SEO pour la gestion des métadonnées (Open Graph, Twitter Cards, etc.).
 * Gère automatiquement les liens canoniques et les alternatives linguistiques (hreflang).
 */
export default function Seo({
  title,
  description,
  image,
  canonical,
  robots = "index,follow",
  keywords,
}: SeoProps) {
  const { pathname } = useLocation();
  const lang = useLang();
  const computedCanonical = canonical ?? getCanonicalUrl(pathname);

  const slug = pathname.split("/").slice(2).join("/");
  const normalizedSlug = slug ? `/${slug}` : "";
  let currentPathKey: PathKey = "accueil";

  // Recherche de la clé de route abstraite correspondant au chemin actuel
  // pour générer les liens alternatifs corrects dans toutes les langues.

  for (const [key, translations] of Object.entries(pathTranslations)) {
    if (translations[lang] === normalizedSlug) {
      currentPathKey = key as PathKey;
      break;
    }
  }

  const frSlug = getPath(currentPathKey, "fr");
  const enSlug = getPath(currentPathKey, "en");

  const frUrl = `${BASE_URL}/fr${frSlug}`;
  const enUrl = `${BASE_URL}/en${enSlug}`;

  const ogLocale = lang === "fr" ? "fr_CH" : "en_GB";
  const ogAlternate = lang === "fr" ? "en_GB" : "fr_CH";

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content="inSYNK" />

      {/* GEO Optimization: Local grounding */}
      <meta name="geo.region" content="CH-GE" />
      <meta name="geo.placename" content="Genève" />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={computedCanonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="inSYNK" />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:locale:alternate" content={ogAlternate} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta property="twitter:domain" content="insynk.ch" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:url" content={computedCanonical} />

      <link rel="canonical" href={computedCanonical} />

      <link rel="alternate" hrefLang="fr" href={frUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={frUrl} />

      <meta name="robots" content={robots} />
    </Head>
  );
}
