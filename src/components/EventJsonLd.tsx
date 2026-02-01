export type EventJsonLdProps = {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location: string;
  imageUrl: string;
  eventUrl: string;
};

export default function EventJsonLd({
  name,
  description,
  startDate,
  endDate,
  location,
  imageUrl,
  eventUrl,
}: EventJsonLdProps) {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date(start);
  if (!endDate) {
    end.setDate(start.getDate() + 1);
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name,
    description,
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    location: {
      "@type": "Place",
      name: location,
      address: location,
    },
    image: imageUrl,
    url: eventUrl,
    organizer: {
      "@type": "DanceGroup",
      name: "inSYNK",
      url: "https://insynk.ch",
    },
    performer: {
      "@type": "DanceGroup",
      name: "inSYNK",
    },
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      price: "0",
      priceCurrency: "CHF",
      url: eventUrl,
      validFrom: start.toISOString(),
    },
  };

  return <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>;
}
