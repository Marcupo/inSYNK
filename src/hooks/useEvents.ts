import { useMemo, useState } from "react";
import eventsData from "../data/eventsData";
import type { EventEntry } from "../data/types";

/**
 * Structure d'un événement regroupé.
 * Un événement peut avoir plusieurs dates/heures (ex: représentations multiples).
 */
export interface GroupedEvent {
  title: string;
  location: string;
  link?: string;
  type?: string;
  type2?: string;
  description: Record<string, string>;
  image: string;
  passed: boolean;
  datetimes: { date: string; time?: string }[];
}

/**
 * Regroupe les événements similaires (même titre, lieu, lien, type, année)
 * pour éviter les doublons d'affichage et lister toutes les dates disponibles.
 */
function groupEvents(events: EventEntry[]): GroupedEvent[] {
  const groups = new Map<string, GroupedEvent>();

  for (const event of events) {
    const year = new Date(event.date).getFullYear();
    const typeKey = [event.type, event.type2].filter(Boolean).join("+");
    const key = `${event.title}-${event.location}-${event.link}-${typeKey}-${year}`;
    const datetime = {
      date: event.date,
      time: event.time && event.time !== "00:00" ? event.time : undefined,
    };

    if (!groups.has(key)) {
      groups.set(key, {
        title: event.title,
        location: event.location,
        link: event.link,
        type: event.type,
        type2: event.type2,
        description: event.description,
        image: event.image,
        passed: event.passed,
        datetimes: [datetime],
      });
    } else {
      groups.get(key)?.datetimes.push(datetime);
    }
  }

  return Array.from(groups.values()).map((group) => ({
    ...group,
    datetimes: group.datetimes.sort((a, b) => a.date.localeCompare(b.date)),
  }));
}

/**
 * Hook pour récupérer et organiser les événements (passés et à venir).
 * Permet le tri dynamique (croissant/décroissant) des listes.
 */
export function useEvents() {
  const [reverseUpcomingOrder, setReverseUpcomingOrder] = useState(false);
  const [reversePastOrder, setReversePastOrder] = useState(false);

  const grouped = useMemo(() => groupEvents(eventsData), []);

  const upcoming = useMemo(() => {
    return grouped
      .filter((e) => !e.passed)
      .sort((a, b) =>
        reverseUpcomingOrder
          ? b.datetimes[0].date.localeCompare(a.datetimes[0].date)
          : a.datetimes[0].date.localeCompare(b.datetimes[0].date)
      );
  }, [grouped, reverseUpcomingOrder]);

  const past = useMemo(() => {
    return grouped
      .filter((e) => e.passed)
      .sort((a, b) =>
        reversePastOrder
          ? a.datetimes[0].date.localeCompare(b.datetimes[0].date)
          : b.datetimes[0].date.localeCompare(a.datetimes[0].date)
      );
  }, [grouped, reversePastOrder]);

  return {
    upcoming,
    past,
    reverseUpcomingOrder,
    setReverseUpcomingOrder,
    reversePastOrder,
    setReversePastOrder,
  };
}
