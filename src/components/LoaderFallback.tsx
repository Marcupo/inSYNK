import { useTranslation } from "react-i18next";
import { useLang } from "@/hooks/useLang";

export default function LoaderFallback() {
  const { t } = useTranslation();
  const lang = useLang();

  const text: Record<string, string> = {
    fr: "Chargement en cours...",
    en: "Loading...",
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center min-h-[60vh] text-gray-700 dark:text-gray-300"
    >
      <span className="animate-pulse text-lg font-medium">
        {text[lang] ?? t("common.loading", { defaultValue: text.fr })}
      </span>
    </div>
  );
}
