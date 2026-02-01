import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { BASE_URL, getPath } from "@/helpers/pathTranslations";
import { useLang } from "@/hooks/useLang";
import Seo from "../components/Seo";
import EventCard from "../components/EventCard";
import EventJsonLd from "../components/EventJsonLd";
import { useEvents } from "../hooks/useEvents";

/**
 * Formate les dates d'un événement pour l'affichage.
 * Gère les événements sur un seul jour ou sur plusieurs jours (du ... au ...).
 */
import { formatDates } from "../helpers/dateHelpers";

/**
 * Page "Événements" listant les événements à venir et passés.
 * Permet de trier les événements par date.
 */
export default function Events() {
  const { t } = useTranslation();
  const lang = useLang();
  const evenementsSlug = getPath("evenements", lang);
  const fullUrl = `${BASE_URL}/${lang}${
    evenementsSlug ? `${evenementsSlug}` : ""
  }`;

  const {
    upcoming,
    past,
    reverseUpcomingOrder,
    setReverseUpcomingOrder,
    reversePastOrder,
    setReversePastOrder,
  } = useEvents();

  return (
    <>
      <Seo
        title={`${t("seo.eventsTitle")}`}
        description={t("seo.eventsDescription")}
        url={fullUrl}
        image="/og-image.jpg"
      />

      <section className="text-center py-10 px-4" aria-labelledby="page-title">
        <h1
          id="page-title"
          className="text-4xl font-extrabold text-primary mb-4"
        >
          {t("events.title")}
        </h1>
        <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto text-lg">
          {t("events.intro")}
        </p>
      </section>

      <section
        className="p-6 max-w-6xl mx-auto"
        aria-labelledby="upcoming-events-title"
      >
        <div className="flex justify-between items-center mb-6">
          <h2
            id="upcoming-events-title"
            className="text-2xl font-bold text-primary dark:text-primary-alt2"
          >
            {t("events.upcoming")}
          </h2>
          <button
            type="button"
            onClick={() => setReverseUpcomingOrder((prev) => !prev)}
            aria-pressed={reverseUpcomingOrder}
            aria-label={t("events.sortUpcomingLabel")}
            className="ml-4 text-sm font-medium border border-primary text-primary dark:border-primary-alt2 dark:text-primary-alt2 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-primary hover:text-white dark:hover:bg-primary-alt2 dark:hover:text-black transition"
          >
            <span className="text-base" aria-hidden="true">
              {reverseUpcomingOrder ? "▲" : "▼"}
            </span>
            {t(
              reverseUpcomingOrder
                ? "events.sortFarthest"
                : "events.sortClosest"
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {upcoming.map((event) => (
            <React.Fragment key={`${event.title}-${event.datetimes[0].date}`}>
              <EventJsonLd
                name={event.title}
                description={event.description[lang] || event.description.fr}
                startDate={new Date(event.datetimes[0].date).toISOString()}
                endDate={
                  event.datetimes.length > 1
                    ? new Date(
                        event.datetimes[event.datetimes.length - 1].date
                      ).toISOString()
                    : undefined
                }
                location={event.location}
                imageUrl={`${BASE_URL}/images/events/1440x640/${event.image}`}
                eventUrl={fullUrl}
              />
              <EventCard
                title={event.title}
                date={formatDates(event.datetimes, lang)}
                location={event.location}
                description={event.description[lang] || event.description.fr}
                imageName={event.image}
                link={event.link}
                type={event.type}
                type2={event.type2}
                passed={false}
                datetimes={event.datetimes}
              />
            </React.Fragment>
          ))}
        </div>
      </section>

      <section
        className="dark:bg-gray-900 p-6 max-w-6xl mx-auto border-t border-gray-200 dark:border-gray-700"
        aria-labelledby="past-events-title"
      >
        <div className="flex justify-between items-center mb-6">
          <h2
            id="past-events-title"
            className="text-2xl font-bold text-primary dark:text-primary-alt2"
          >
            {t("events.past")}
          </h2>
          <button
            type="button"
            onClick={() => setReversePastOrder((prev) => !prev)}
            aria-pressed={reversePastOrder}
            aria-label={t("events.sortPastLabel")}
            className="ml-4 text-sm font-medium border border-primary text-primary dark:border-primary-alt2 dark:text-primary-alt2 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-primary hover:text-white dark:hover:bg-primary-alt2 dark:hover:text-black transition"
          >
            <span className="text-base" aria-hidden="true">
              {reversePastOrder ? "▲" : "▼"}
            </span>
            {t(reversePastOrder ? "events.sortOldest" : "events.sortNewest")}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {past.map((event) => (
            <React.Fragment key={`${event.title}-${event.datetimes[0].date}`}>
              <EventJsonLd
                name={event.title}
                description={event.description[lang] || event.description.fr}
                startDate={new Date(event.datetimes[0].date).toISOString()}
                endDate={
                  event.datetimes.length > 1
                    ? new Date(
                        event.datetimes[event.datetimes.length - 1].date
                      ).toISOString()
                    : undefined
                }
                location={event.location}
                imageUrl={`${BASE_URL}/images/events/1440x640/${event.image}`}
                eventUrl={fullUrl}
              />
              <EventCard
                title={event.title}
                date={formatDates(event.datetimes, lang)}
                location={event.location}
                description={event.description[lang] || event.description.fr}
                imageName={event.image}
                link={event.link}
                type={event.type}
                type2={event.type2}
                passed={true}
              />
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="text-center py-20 px-6" aria-labelledby="booking-cta">
        <h2 id="booking-cta" className="sr-only">
          Booking
        </h2>
        <Link
          to={`/${lang}${getPath("contact", lang)}`}
          className="inline-block bg-primary dark:bg-primary text-white font-semibold px-8 py-3 rounded-lg shadow hover:shadow-xl transition"
        >
          {t("events.bookNow")}
        </Link>
      </section>
    </>
  );
}
