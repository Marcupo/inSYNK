import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { BASE_URL, getPath } from "@/helpers/pathTranslations";
import { useLang } from "@/hooks/useLang";
import Seo from "../components/Seo";
import RecentSocials from "../components/RecentSocials";
import YouTubeLite from "../components/YouTubeLite";
import membersData from "../data/membersData";

/**
 * Indices pour les points forts (strengths) utilisés pour l'itération.
 * Correspond aux clés de traduction `home.strengths.{index}`.
 */
const STRENGTH_INDICES = [0, 1, 2, 3] as const;

export default function Home() {
  const { t } = useTranslation();
  const lang = useLang();
  const homeSlug = getPath("accueil", lang);
  const fullUrl = `${BASE_URL}/${lang}${homeSlug ? `/${homeSlug}` : ""}`;

  return (
    <>
      <Seo
        title={`${t("seo.homeTitle")}`}
        description={t("seo.homeDescription")}
        url={fullUrl}
        image="/og-image.jpg"
      />

      {/* Section Hero */}
      <section
        className="relative h-[90vh] w-full bg-gray-900"
        aria-label={t("home.heroTitle")}
        aria-labelledby="page-title"
      >
        <img
          src="/images/home/background.webp"
          alt={t("home.heroImageAlt")}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-4">
          <h1
            id="page-title"
            className="text-4xl md:text-5xl font-extrabold drop-shadow-xl mb-4"
          >
            <span className="block">inSYNK</span>
            {t("home.heroTitle")}
          </h1>
          <p className="text-lg md:text-xl drop-shadow-md mb-6 max-w-2xl">
            {t("home.heroSubtitle")}
          </p>
          <Link
            to={`/${lang}${getPath("contact", lang)}`}
            className="inline-block bg-primary text-white text-lg font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-xl hover:bg-red-600 transition-transform transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            {t("home.bookingButton")}
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section
        className="bg-gray-100 dark:bg-gray-900 text-center py-10 px-6 border-t border-b border-gray-200 dark:border-gray-700"
        aria-labelledby="home-intro-title"
      >
        <article className="max-w-3xl mx-auto">
          <h2
            id="home-intro-title"
            className="text-3xl font-bold text-primary mb-4"
          >
            {t("home.introH1")}
          </h2>
          <div className="h-1 w-40 mx-auto bg-primary rounded-full mb-8" />
          <div className="space-y-6 mb-12">
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              {t("home.introH2")}
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              {t("home.introParagraph1")}
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              {t("home.introParagraph2")}
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              {t("home.introParagraph3")}
            </p>
          </div>
          <Link
            to={`/${lang}${getPath("contact", lang)}`}
            className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-red-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {t("home.bookingButton")}
          </Link>
        </article>
      </section>

      {/* Vidéo */}
      <section
        className="dark:bg-gray-900 py-10 px-6 border-b border-gray-200 dark:border-gray-700"
        aria-labelledby="video-title"
      >
        <article className="max-w-4xl mx-auto">
          <h2
            id="video-title"
            className="text-3xl font-bold text-center text-primary mb-4"
          >
            {t("home.videoTitle")}
          </h2>
          <div className="h-1 w-40 mx-auto bg-primary rounded-full mb-8" />
          {/* Intégration YouTube légère (sans préchargement) */}
          <YouTubeLite id="9QdgMv-Nw48" title="inSYNK Performance" />
        </article>
      </section>

      <RecentSocials />

      {/* Points forts */}
      <section
        className="bg-gray-100 dark:bg-gray-900 px-6 py-10 border-y border-gray-200 dark:border-gray-700"
        aria-labelledby="strengths-title"
      >
        <h2
          id="strengths-title"
          className="text-3xl font-bold text-center mb-4 text-primary dark:text-primary"
        >
          {t("home.strengthsTitle")}
        </h2>
        <div className="h-1 w-40 mx-auto bg-primary rounded-full mb-8" />
        <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-6xl mx-auto text-center">
          {STRENGTH_INDICES.map((index) => (
            <li key={index} className="h-full">
              <article className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md hover:shadow-xl transition flex flex-col items-center h-full">
                <div className="text-4xl mb-4" aria-hidden="true">
                  {t(`home.strengths.${index}.icon`)}
                </div>
                <h3 className="text-lg font-bold text-primary-alt dark:text-primary-alt2 mb-2">
                  {t(`home.strengths.${index}.title`)}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  {t(`home.strengths.${index}.desc`)}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* Membres */}
      <section
        className="bg-white dark:bg-gray-900 py-10 px-6"
        aria-labelledby="home-members-title"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2
              id="home-members-title"
              className="text-3xl font-bold text-primary mb-4"
            >
              {t("home.aboutTitle")}
            </h2>
            <div className="h-1 w-40 mx-auto bg-primary rounded-full mb-8" />
            <p className="text-gray-700 dark:text-gray-300 text-lg max-w-3xl mx-auto">
              {t("home.aboutDescription")}
            </p>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {membersData.map((member) => (
              <li
                key={member.instagram}
                className="relative group rounded-xl overflow-hidden shadow-md"
              >
                <img
                  src={`/images/members/640/${member.image}`}
                  srcSet={`/images/members/320/${member.image} 320w, /images/members/640/${member.image} 640w`}
                  sizes="(max-width: 640px) 100vw, 640px"
                  alt={t("members.alt", { name: member.name })}
                  title={member.name}
                  className="object-cover w-full h-40 md:h-48 lg:h-56 transform transition-transform duration-200 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={640}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white text-lg font-semibold select-none">
                    {member.name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
