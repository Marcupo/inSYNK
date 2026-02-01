import type { EventEntry } from "./types";

const eventModules = import.meta.glob<EventEntry[]>("./events.json", {
  eager: true,
  import: "default",
});

const fallbackEvents: EventEntry[] = [];

const eventsData: EventEntry[] = eventModules["./events.json"] ?? fallbackEvents;

export default eventsData;
