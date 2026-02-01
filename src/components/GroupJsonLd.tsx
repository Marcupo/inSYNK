import { useTranslation } from "react-i18next";

export default function GroupJsonLd() {
  const { t } = useTranslation();

  const groupJsonLd = {
    "@context": "https://schema.org",
    "@type": "DanceGroup",
    name: "inSYNK",
    alternateName: ["INSYNK", "inSYNK K-POP Crew", "inSYNK Dance Group"],
    url: "https://insynk.ch/",
    logo: "https://insynk.ch/og-image.jpg",
    description: t("jsonld.description"),
    // GEO Optimization: Disambiguation for AI engines
    disambiguatingDescription:
      "Geneva-based K-Pop dance crew performing at Swiss conventions",
    foundingDate: "2023",
    // GEO Optimization: Semantic context
    knowsAbout: [
      "K-Pop",
      "Dance Covers",
      "K-Pop In Public",
      "Geneva",
      "Switzerland",
    ],
    // GEO Optimization: Local authority
    areaServed: ["Switzerland", "Haute-Savoie"],
    location: {
      "@type": "Place",
      name: "Genève",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Genève",
        addressRegion: "GE",
        addressCountry: "CH",
      },
    },
    member: [
      {
        "@type": "Person",
        name: "Aline",
        url: "https://www.instagram.com/de.ahz",
      },
      {
        "@type": "Person",
        name: "Amel",
        url: "https://www.instagram.com/amel._.c",
      },
      {
        "@type": "Person",
        name: "Andrea",
        url: "https://www.instagram.com/yume_kovers",
      },
      {
        "@type": "Person",
        name: "Dafne",
        url: "https://www.instagram.com/ddisaster",
      },
      {
        "@type": "Person",
        name: "Erica",
        url: "https://www.instagram.com/takorica",
      },
      {
        "@type": "Person",
        name: "Jessica",
        url: "https://www.instagram.com/gaoxiingggg",
      },
      {
        "@type": "Person",
        name: "Jhoanna",
        url: "https://www.instagram.com/jhoanna.crp",
      },
      {
        "@type": "Person",
        name: "Laetitia",
        url: "https://www.instagram.com/moonhimee",
      },
      {
        "@type": "Person",
        name: "Leticia",
        url: "https://www.instagram.com/toraticia",
      },
      {
        "@type": "Person",
        name: "Mariya",
        url: "https://www.instagram.com/marielena_toma",
      },
      {
        "@type": "Person",
        name: "Mekoww",
        url: "https://www.instagram.com/mek0ww",
      },
      {
        "@type": "Person",
        name: "Siena",
        url: "https://www.instagram.com/ryusiena__",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Booking",
      email: "official.insynk@gmail.com",
      url: "https://insynk.ch/contact",
      availableLanguage: ["fr", "en"],
    },
    sameAs: [
      "https://www.instagram.com/insynk_official/",
      "https://www.tiktok.com/@insynkofficial",
      "https://www.youtube.com/@insynk.official",
    ],
    award: [
      "Best Swiss K-POP Crew 2024",
      "3rd winner at K-Pop World Festival Switzerland",
    ],
    alumni: {
      "@type": "DanceGroup",
      name: "District Crew",
      url: "https://www.youtube.com/@districtcrew8925",
    },
  };

  return (
    <script type="application/ld+json">{JSON.stringify(groupJsonLd)}</script>
  );
}
