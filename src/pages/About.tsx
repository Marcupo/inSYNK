import { useTranslation } from "react-i18next";
import Seo from "../components/Seo";
import membersData from "../data/membersData";
import { BASE_URL, getPath } from "@/helpers/pathTranslations";
import { useLang } from "@/hooks/useLang";

/**
 * Page "À propos" présentant l'esprit du groupe et la liste des membres.
 */
export default function About() {
  const { t } = useTranslation();
  const lang = useLang();
  const membersSlug = getPath("apropos", lang);
  const fullUrl = `${BASE_URL}/${lang}${membersSlug ? `/${membersSlug}` : ""}`;

  return (
    <>
      <Seo
        title={`${t("seo.membersTitle")}`}
        description={t("seo.membersDescription")}
        url={fullUrl}
        image="/og-image.jpg"
      />

      {/* Titre principal */}
      <section
        className="text-center py-16 px-4"
        aria-labelledby="spirit-title"
      >
        <h1
          id="spirit-title"
          className="text-4xl font-extrabold text-primary mb-4"
        >
          {t("members.spiritTitle")}
        </h1>
        <p className="max-w-3xl mx-auto text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
          {t("members.spiritText")}
        </p>
      </section>

      {/* Section Nos membres */}
      <section
        className="dark:bg-gray-900 pb-20 px-6 text-center"
        aria-labelledby="page-title"
      >
        <h2
          id="page-title"
          className="text-3xl font-bold text-primary dark:text-primary-dark mb-6"
        >
          {t("members.title")}
        </h2>
        <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto text-lg">
          {t("members.intro")}
        </p>
      </section>

      {/* Grille des membres */}
      <section
        className="px-6 pb-20 max-w-7xl mx-auto"
        aria-labelledby="members-grid-heading"
      >
        <h2 id="members-grid-heading" className="sr-only">
          {t("members.sectionTitle")}
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {membersData.map((member) => (
            <li
              key={member.instagram}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition hover:shadow-2xl hover:scale-105 duration-300 flex flex-col"
            >
              <img
                src={`/images/members/640/${member.image}`}
                srcSet={`/images/members/320/${member.image} 320w, /images/members/640/${member.image} 640w`}
                sizes="(max-width: 640px) 100vw, 640px"
                alt={t("members.alt", { name: member.name })}
                className="w-full h-80 object-cover"
                loading="lazy"
                decoding="async"
                width={640}
                height={640}
              />
              <div className="p-4 text-center flex flex-col items-center">
                <h3 className="text-xl font-bold text-primary dark:text-primary-dark mb-1">
                  {member.name}
                </h3>
                <a
                  href={`https://www.instagram.com/${member.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary-alt mb-1 focus-visible:ring-2 focus-visible:ring-primary-alt rounded-sm"
                >
                  @{member.instagram}
                </a>
                {member.style && (
                  <span className="mt-2 text-sm font-medium text-white bg-primary px-3 py-1 rounded-full">
                    {member.style[lang] ?? member.style.fr ?? ""}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
