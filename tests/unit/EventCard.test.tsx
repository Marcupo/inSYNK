import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import EventCard from "../../src/components/EventCard";

// Mock useTranslation
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: "en" },
  }),
}));

// Mock AddToCalendar
vi.mock("../../src/components/AddToCalendar", () => ({
  default: () => <div data-testid="add-to-calendar" />,
}));

describe("EventCard Read More Logic", () => {
  const defaultProps = {
    title: "Test Event",
    date: "2023-01-01",
    location: "Test Location",
  };

  it("does not apply line-clamp-3 for short descriptions (<= 308 chars)", () => {
    const shortDesc = "a".repeat(308);
    render(<EventCard {...defaultProps} description={shortDesc} />);
    
    const descEl = screen.getByText(shortDesc);
    expect(descEl).not.toHaveClass("line-clamp-3");
  });

  it("applies line-clamp-3 for long descriptions (> 308 chars)", () => {
    const longDesc = "a".repeat(309);
    render(<EventCard {...defaultProps} description={longDesc} />);
    
    const descEl = screen.getByText(longDesc);
    expect(descEl).toHaveClass("line-clamp-3");
  });
});
