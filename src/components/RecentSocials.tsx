import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const ELFSIGHT_SCRIPT_SRC = "https://static.elfsight.com/platform/platform.js";

const WIDGETS = [
  {
    id: "elfsight-app-9e4256b0-0d8c-44a3-9f44-ee06d643ff41",
    label: "Instagram",
    icon: <FaInstagram className="text-pink-500" />,
    selector:
      ".elfsight-app-9e4256b0-0d8c-44a3-9f44-ee06d643ff41 .es-slider-layout",
  },
  {
    id: "elfsight-app-b774340a-3a4e-4b64-9c91-dfa3836a9603",
    label: "TikTok",
    icon: <FaTiktok className="text-black dark:text-white" />,
    selector:
      ".elfsight-app-b774340a-3a4e-4b64-9c91-dfa3836a9603 .es-slider-layout",
  },
  {
    id: "elfsight-app-e169574f-116d-48a7-b1e1-deab10975d86",
    label: "YouTube",
    icon: <FaYoutube className="text-red-600" />,
    selector:
      ".elfsight-app-e169574f-116d-48a7-b1e1-deab10975d86 .es-slider-layout",
  },
];

function injectElfsightScript() {
  if (!document.querySelector(`script[src="${ELFSIGHT_SCRIPT_SRC}"]`)) {
    const script = document.createElement("script");
    script.src = ELFSIGHT_SCRIPT_SRC;
    script.async = true;
    script.dataset.elfsightAppLazy = "true";
    document.body.appendChild(script);
  } else {
    window.elfsight?.reload?.();
  }
}

export default function RecentSocials() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Chargement différé (lazy load) pour améliorer les performances initiales
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoad) {
      injectElfsightScript();
    }
  }, [shouldLoad]);

  return (
    <aside aria-labelledby="recent-socials-title" role="region">
      <section
        className="py-10"
        ref={sectionRef}
      >
        <h2
          id="recent-socials-title"
          className="text-3xl font-bold text-center text-primary mb-4"
        >
          {t("home.recentPostTitle")}
        </h2>
        <div className="h-1 w-40 mx-auto bg-primary rounded-full mb-8" />
        {shouldLoad && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 mb-20">
            {WIDGETS.map((props) => (
              <SocialWidgetCard key={props.id} {...props} />
            ))}
          </div>
        )}
      </section>
    </aside>
  );
}

type WidgetProps = {
  id: string;
  label: string;
  icon: React.ReactNode;
  selector: string;
};

function SocialWidgetCard({ id, label, icon, selector }: WidgetProps) {
  useEffect(() => {
    // Vérifie périodiquement la disponibilité du widget Elfsight pour nettoyer le DOM injecté
    const interval = setInterval(() => {
      const widgetReady = !!document.querySelector(selector);
      if (widgetReady) {
        // Suppression ciblée des badges promotionnels uniquement dans ce widget spécifique
        const widgetRoot = document.querySelector(`.${id}`);
        if (widgetRoot) {
          const badges = widgetRoot.querySelectorAll(
            'a[href*="elfsight.com"][target="_blank"]',
          );
          badges.forEach((el) => el.remove());
        }
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [id, selector]);

  return (
    <div className="overflow-hidden rounded-xl shadow-lg bg-white dark:bg-gray-800 p-4">
      <div className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700 dark:text-white">
        {icon}
        {label}
      </div>
      <div className={id} />
    </div>
  );
}
