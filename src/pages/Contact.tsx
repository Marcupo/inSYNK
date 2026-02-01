import { useTranslation } from "react-i18next";
import Seo from "../components/Seo";
import ContactForm from "../components/ContactForm";
import { BASE_URL, getPath } from "@/helpers/pathTranslations";
import { useLang } from "@/hooks/useLang";
import faqData from "../data/faq.json";
import FAQJsonLd from "../components/FAQJsonLd";

/**
 * Page de contact incluant le formulaire, la FAQ et les informations pratiques.
 */
export default function Contact() {
  const { t } = useTranslation();
  const lang = useLang();
  const contactSlug = getPath("contact", lang);
  const fullUrl = `${BASE_URL}/${lang}${contactSlug ? `/${contactSlug}` : ""}`;
  const faq = faqData[lang] ?? faqData["fr"];

  return (
    <>
      <Seo
        title={`${t("seo.contactTitle")}`}
        description={t("seo.contactDescription")}
        url={fullUrl}
        image="/og-image.jpg"
      />

      {/* Section Hero */}
      <section
        className="relative h-[60vh] w-full flex items-center justify-center text-center px-6"
        aria-labelledby="page-title"
      >
        <img
          src="/images/contact/performance-temp.webp"
          alt={t("contact.heroImageAlt")}
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/50 z-0" aria-hidden="true" />
        <div className="relative z-10 text-white max-w-3xl mx-auto">
          <h1
            id="page-title"
            className="text-4xl md:text-5xl font-extrabold drop-shadow mb-4"
          >
            {t("contact.title")}
          </h1>
          <p className="text-lg md:text-xl drop-shadow">{t("contact.desc")}</p>
        </div>
      </section>

      {/* Prestations */}
      <section
        className="bg-white dark:bg-gray-900 text-center pt-10 px-6"
        aria-labelledby="contact-services-title"
      >
        <div className="max-w-5xl mx-auto space-y-6">
          <h2
            id="contact-services-title"
            className="text-3xl font-bold text-primary"
          >
            {t("contact.bookingTitle")}
          </h2>
          <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300">
            {t("contact.bookingSubtitle")}
          </h3>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            {t("contact.servicesIntro")}
          </p>
          <h4 className="text-2xl font-bold text-primary flex items-center justify-center gap-2 pt-6">
            {t("contact.servicesTitle")}
          </h4>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {["show", "rpd", "animation", "festival", "comp", "collab"].map(
              (key) => (
                <div
                  key={key}
                  className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow hover:shadow-md transition-all duration-300 text-left"
                >
                  <h4 className="text-lg font-semibold text-primary dark:text-primary-alt2 mb-2">
                    {t(`contact.services.${key}`)}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {t(`contact.descriptions.${key}`)}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section
        className="max-w-5xl mx-auto px-6 py-12"
        aria-labelledby="contact-form-title"
      >
        <ContactForm />
      </section>

      {/* FAQ */}
      <section
        className="max-w-5xl mx-auto px-6 pb-14"
        aria-labelledby="faq-title"
      >
        <h2
          id="faq-title"
          className="text-2xl font-bold text-primary dark:text-primary-alt2 text-center mb-4"
        >
          FAQ
        </h2>
        <div className="dark:bg-gray-800 p-6 rounded-xl shadow space-y-4">
          {faq.map((item, i) => (
            <details
              key={i}
              className="group rounded-xl bg-gray-50 dark:bg-gray-900 p-5 shadow-sm hover:shadow transition"
            >
              <summary
                tabIndex={0}
                className="cursor-pointer text-base md:text-lg font-semibold text-primary dark:text-primary-alt2 group-open:mb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-alt rounded"
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") {
                    e.preventDefault();
                    (e.target as HTMLElement).click();
                  }
                }}
              >
                {item.question}
              </summary>
              <p className="text-base text-gray-800 dark:text-gray-300 mt-4 pl-2 border-l-4 border-primary dark:border-primary-alt">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
        <FAQJsonLd />
      </section>

      {/* Infos pratiques */}
      <section
        className="bg-gray-100 dark:bg-gray-800 max-w-4xl mb-20 mx-6 md:mx-auto p-6 rounded-xl"
        aria-labelledby="infos-title"
      >
        <h2
          id="infos-title"
          className="text-2xl font-bold text-primary dark:text-primary-alt2 mb-6 text-center"
        >
          {t("contact.meta.title")}
        </h2>
        <div className="grid md:grid-cols-2 gap-6 text-left text-base">
          <div className="flex gap-3 items-start">
            <span className="text-2xl" aria-hidden="true">
              📍
            </span>
            <p>{t("contact.meta.location")}</p>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-2xl" aria-hidden="true">
              🔐
            </span>
            <p>{t("contact.meta.privacy")}</p>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-2xl" aria-hidden="true">
              ⏱️
            </span>
            <p>{t("contact.meta.delay")}</p>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-2xl" aria-hidden="true">
              📬
            </span>
            <a
              href="mailto:contact@insynk.ch"
              className="underline text-primary-alt dark:text-primary-alt2 font-bold text-lg"
            >
              contact@insynk.ch
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
