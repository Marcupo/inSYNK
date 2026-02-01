import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import AddToCalendar from "./AddToCalendar";

export type EventCardProps = {
  title: string;
  date: string;
  location: string;
  description?: string;
  link?: string;
  passed?: boolean;
  imageName?: string;
  /** Type principal de l'événement (ex: performance, compétition) */
  type?:
    | "performance"
    | "showcase"
    | "competition"
    | "festival"
    | "rpd"
    | "jury"
    | "collab"
    | string;
  /** Type secondaire optionnel */
  type2?:
    | "performance"
    | "competition"
    | "festival"
    | "rpd"
    | "showcase"
    | "jury"
    | "collab"
    | string;
  datetimes?: { date: string; time?: string }[];
};

/**
 * Mapping des couleurs en fonction du type d'événement.
 * Utilise des classes Tailwind pour le style.
 */
const TYPE_COLORS: Record<string, string> = {
  performance: "bg-pink-100 text-pink-800",
  competition: "bg-yellow-100 text-yellow-800",
  comp: "bg-yellow-100 text-yellow-800",
  festival: "bg-blue-100 text-blue-800",
  rpd: "bg-green-100 text-green-800",
  showcase: "bg-purple-100 text-purple-800",
  collab: "bg-fuchsia-100 text-fuchsia-800",
  jury: "bg-red-100 text-red-800",
};

const MAX_CHARS_NO_TRUNCATE = 308;

/**
 * Carte affichant les détails d'un événement (titre, date, lieu, description, etc.).
 * Gère l'affichage conditionnel de la description (tronquée/étendue) et l'accessibilité.
 */
export default function EventCard({
  title,
  date,
  location,
  description,
  link,
  passed = false,
  imageName,
  type,
  type2,
  datetimes,
}: EventCardProps) {
  const { t, i18n } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const descId = useId();

  useEffect(() => {
    const el = descRef.current;
    if (!el) return;

    const measure = () => {
      const truncated = el.scrollHeight > el.clientHeight + 1;
      setIsTruncated(truncated);
    };

    if (!expanded) {
      measure();
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
  }, [description, expanded]);

  const types = [type, type2].filter(Boolean) as string[];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col">
      {imageName && (
        <img
          src={`/images/events/720x320/${imageName}`}
          srcSet={`/images/events/720x320/${imageName} 720w,
            /images/events/1440x640/${imageName} 1440w`}
          sizes="(max-width: 767px) 100vw, 50vw"
          alt={t("events.imageAlt", { title })}
          className="w-full h-40 object-cover"
          loading="lazy"
          decoding="async"
          width={1440}
          height={640}
        />
      )}

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-primary-dark">{title}</h3>
          {types.length > 0 && (
            <span className="flex gap-2">
              {types.map((tp) => (
                <span
                  key={tp}
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    TYPE_COLORS[tp] || "bg-gray-200 text-gray-800"
                  }`}
                >
                  {t(`events.type.${tp}`)}
                </span>
              ))}
            </span>
          )}
        </div>

        <p className="text-sm text-gray-700 dark:text-gray-100 mb-1">{date}</p>
        <p className="text-sm text-gray-700 dark:text-gray-100 mb-2">
          {location}
        </p>

        {description && (
          <>
            <p
              id={`desc-${descId}`}
              ref={descRef}
              className={`text-gray-700 dark:text-gray-100 text-sm leading-snug ${
                expanded || (description && description.length <= MAX_CHARS_NO_TRUNCATE)
                  ? ""
                  : "line-clamp-3"
              }`}
            >
              {description}
            </p>

            {isTruncated && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                aria-controls={`desc-${descId}`}
                className="mt-2 text-sm font-semibold text-primary dark:text-primary-alt2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-alt rounded-sm"
                aria-label={
                  expanded
                    ? t("events.collapseDescriptionAria", {
                        title,
                        defaultValue:
                          i18n.language === "fr"
                            ? "Réduire la description de {{title}}"
                            : "Collapse description for {{title}}",
                      })
                    : t("events.expandDescriptionAria", {
                        title,
                        defaultValue:
                          i18n.language === "fr"
                            ? "Afficher toute la description de {{title}}"
                            : "Expand full description for {{title}}",
                      })
                }
              >
                {expanded
                  ? t("events.readLess", {
                      defaultValue:
                        i18n.language === "fr" ? "Réduire" : "Show less",
                    })
                  : t("events.readMore", {
                      defaultValue:
                        i18n.language === "fr" ? "Lire la suite" : "Read more",
                    })}
              </button>
            )}
          </>
        )}
      </div>

      <div className="px-6 pb-6 mt-auto items-end
                      block
                      [@media(min-width:500px)_and_(max-width:767px)]:flex
                      [@media(min-width:768px)_and_(max-width:969px)]:block
                      [@media(min-width:970px)]:flex">
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("events.moreInfoAria", { title })}
            className="inline-block text-sm font-semibold text-primary dark:text-primary-alt2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-alt rounded-sm"
          >
            {t("events.moreInfo")}
          </a>
        )}

        {!passed && datetimes && datetimes.length > 0 && (
          <div className="ml-auto">
            <AddToCalendar
              event={{
                title,
                description,
                location,
                startDate:
                  datetimes[0].date +
                  (datetimes[0].time && datetimes[0].time !== "00:00"
                    ? `T${datetimes[0].time}`
                    : ""),
                endDate:
                  datetimes.length > 1
                    ? datetimes[datetimes.length - 1].date +
                      (datetimes[datetimes.length - 1].time &&
                      datetimes[datetimes.length - 1].time !== "00:00"
                        ? `T${datetimes[datetimes.length - 1].time}`
                        : "")
                    : undefined,
                allDay: !datetimes[0].time || datetimes[0].time === "00:00",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
