/**
 * Helper functions to generate calendar events (Google Calendar, ICS).
 *
 * @packageDocumentation
 */

/**
 * Interface representing the necessary data to create a calendar event.
 */
/**
 * Interface representing the necessary data to create a calendar event.
 */
export interface CalendarEvent {
  title: string;
  description?: string;
  location?: string;
  startDate: string; // ISO string
  endDate?: string; // ISO string
  allDay?: boolean;
}

/**
 * Generates a Google Calendar URL for the given event.
 *
 * @param event - The event data.
 * @returns The Google Calendar URL.
 */
export function generateGoogleCalendarUrl(event: CalendarEvent): string {
  const { title, description, location, startDate, endDate, allDay } = event;

  const formatTime = (dateStr: string, isAllDay: boolean) => {
    const date = new Date(dateStr);
    if (isAllDay) {
      return date.toISOString().split("T")[0].replace(/-/g, "");
    }
    return date.toISOString().replace(/-|:|\.\d\d\d/g, "");
  };

  const start = formatTime(startDate, !!allDay);
  let end = "";

  if (endDate) {
    // For Google Calendar all-day events, end date is exclusive (next day)
    if (allDay) {
      const e = new Date(endDate);
      e.setDate(e.getDate() + 1);
      end = formatTime(e.toISOString(), true);
    } else {
      end = formatTime(endDate, false);
    }
  } else {
    if (allDay) {
      // Single day all-day event: start = YYYYMMDD, end = YYYYMMDD + 1 day
      const s = new Date(startDate);
      s.setDate(s.getDate() + 1);
      end = formatTime(s.toISOString(), true);
    } else {
      // 1 hour duration
      const s = new Date(startDate);
      s.setHours(s.getHours() + 1);
      end = formatTime(s.toISOString(), false);
    }
  }

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
  });

  if (description) {
    params.append("details", description);
  }

  if (location) {
    params.append("location", location);
  }

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates the content of an .ics file for the given event.
 *
 * @param event - The event data.
 * @returns The content of the .ics file.
 */
export function generateIcsFileContent(event: CalendarEvent): string {
  const { title, description, location, startDate, endDate, allDay } = event;

  const formatTime = (dateStr: string, isAllDay: boolean) => {
    const date = new Date(dateStr);
    if (isAllDay) {
      return `;VALUE=DATE:${date.toISOString().split("T")[0].replace(/-/g, "")}`;
    }
    return `:${date.toISOString().replace(/-|:|\.\d\d\d/g, "")}`;
  };

  const start = formatTime(startDate, !!allDay);
  let end = "";

  if (endDate) {
    if (allDay) {
       // ICS all-day end date is exclusive
      const e = new Date(endDate);
      e.setDate(e.getDate() + 1);
      end = formatTime(e.toISOString(), true);
    } else {
      end = formatTime(endDate, false);
    }
  } else {
    if (allDay) {
      const s = new Date(startDate);
      s.setDate(s.getDate() + 1);
      end = formatTime(s.toISOString(), true);
    } else {
      const s = new Date(startDate);
      s.setHours(s.getHours() + 1);
      end = formatTime(s.toISOString(), false);
    }
  }

  const now = new Date().toISOString().replace(/-|:|\.\d\d\d/g, "");

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//inSYNK//Website//EN
BEGIN:VEVENT
UID:${now}-${startDate.replace(/[^a-zA-Z0-9]/g, "")}@insynk.ch
DTSTAMP:${now}
DTSTART${start}
DTEND${end}
SUMMARY:${title}
DESCRIPTION:${description || ""}
LOCATION:${location || ""}
END:VEVENT
END:VCALENDAR`;
}

/**
 * Triggers the download of an .ics file for the given event.
 *
 * @param event - The event data.
 */
export function downloadIcsFile(event: CalendarEvent): void {
  const content = generateIcsFileContent(event);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${event.title.replace(/\s+/g, "")}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
