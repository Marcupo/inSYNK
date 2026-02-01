import { useTranslation } from "react-i18next";
import { FaGoogle, FaApple } from "react-icons/fa";
import {
  generateGoogleCalendarUrl,
  downloadIcsFile,
  type CalendarEvent,
} from "../helpers/calendarHelpers";

interface AddToCalendarProps {
  event: CalendarEvent;
}

/**
 * Component displaying buttons to add an event to the calendar.
 * Shows inline buttons for Google Calendar and iCal/Outlook.
 */
export default function AddToCalendar({ event }: AddToCalendarProps) {
  const { t } = useTranslation();

  const handleGoogleClick = () => {
    const modifiedEvent = {
      ...event,
      title: `inSYNK - ${event.title}`,
      description: `${event.description || ""}\n\n${t("events.addedFrom")}`,
    };
    const url = generateGoogleCalendarUrl(modifiedEvent);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleIcsClick = () => {
    const modifiedEvent = {
      ...event,
      title: `inSYNK - ${event.title}`,
      description: `${event.description || ""}\\n\\n${t("events.addedFrom")}`,
    };
    downloadIcsFile(modifiedEvent);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={handleGoogleClick}
        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-primary border border-primary rounded-md hover:bg-primary hover:text-white dark:text-primary-alt2 dark:border-primary-alt2 dark:hover:bg-primary-alt2 dark:hover:text-black transition-colors"
        aria-label={t("events.addToGoogleCalendar")}
      >
        <FaGoogle aria-hidden="true" />
        {t("events.googleCalendar")}
      </button>

      <button
        type="button"
        onClick={handleIcsClick}
        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-primary border border-primary rounded-md hover:bg-primary hover:text-white dark:text-primary-alt2 dark:border-primary-alt2 dark:hover:bg-primary-alt2 dark:hover:text-black transition-colors"
        aria-label={t("events.downloadIcs")}
      >
        <FaApple aria-hidden="true" />
        {t("events.icalOutlook")}
      </button>
    </div>
  );
}
