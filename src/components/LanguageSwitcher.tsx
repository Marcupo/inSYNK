import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { buildLocalizedPath, type Lang } from "@/helpers/pathTranslations";
import { useLang } from "@/hooks/useLang";

const LANGUAGE_OPTIONS: ReadonlyArray<{
  lang: Lang;
  labelKey: "switcher.fr" | "switcher.en";
  ariaKey: "switcher.switchToFr" | "switcher.switchToEn";
}> = [
  {
    lang: "fr",
    labelKey: "switcher.fr",
    ariaKey: "switcher.switchToFr",
  },
  {
    lang: "en",
    labelKey: "switcher.en",
    ariaKey: "switcher.switchToEn",
  },
];

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const lang = useLang();

  const handleLanguageChange = (targetLang: Lang) => {
    if (targetLang === lang) {
      return;
    }

    const nextPath = buildLocalizedPath(location.pathname, targetLang);

    i18n.changeLanguage(targetLang);
    navigate(nextPath, { preventScrollReset: true });
  };

  return (
    <div
      className="flex gap-2"
      role="group"
      aria-label={t("common.languageSwitcher", { defaultValue: "Language selection" })}
    >
      {LANGUAGE_OPTIONS.map((option) => {
        const isActive = option.lang === lang;
        const label = t(option.labelKey);
        const ariaLabel = isActive ? label : t(option.ariaKey);

        return (
          <button
            key={option.lang}
            type="button"
            onClick={() => handleLanguageChange(option.lang)}
            aria-label={ariaLabel}
            aria-pressed={isActive}
            title={ariaLabel}
            className={`px-2 py-1 rounded transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-alt ${
              isActive
                ? "bg-primary text-white shadow-sm"
                : "bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
