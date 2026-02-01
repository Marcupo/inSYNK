/**
 * Formate les dates d'un événement pour l'affichage.
 * Gère les événements sur un seul jour ou sur plusieurs jours (du ... au ...).
 */
export function formatDates(
  datetimes: { date: string; time?: string }[],
  lang: string
): string {
  const dates = datetimes.map((d) => d.date);
  const times = datetimes.map((d) => d.time).filter(Boolean);

  const formatter = new Intl.DateTimeFormat(lang, {
    weekday: datetimes.length === 1 ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (dates.length === 1) {
    const dateFormatted = formatter.format(new Date(dates[0]));
    const timeFormatted = times[0] ? ` - ${times[0]}` : "";
    return `${dateFormatted}${timeFormatted}`;
  }

  const first = new Date(dates[0]);
  const last = new Date(dates[dates.length - 1]);

  const sameMonth =
    first.getMonth() === last.getMonth() &&
    first.getFullYear() === last.getFullYear();

  const dayFormatter = new Intl.DateTimeFormat(lang, { day: "numeric" });
  const monthYearFormatter = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
  });

  if (sameMonth) {
    return `${lang === "fr" ? "du" : "from"} ${dayFormatter.format(first)} ${
      lang === "fr" ? "au" : "to"
    } ${dayFormatter.format(last)} ${monthYearFormatter.format(last)}`;
  }

  return `${lang === "fr" ? "du" : "from"} ${formatter.format(first)} ${
    lang === "fr" ? "au" : "to"
  } ${formatter.format(last)}`;
}
