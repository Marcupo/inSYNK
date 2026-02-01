import { describe, it, expect } from "vitest";
import { formatDates } from "../../src/helpers/dateHelpers";

describe("formatDates", () => {
  it("formats a single date correctly in French", () => {
    const datetimes = [{ date: "2023-10-25" }];
    const result = formatDates(datetimes, "fr");
    // mercredi 25 octobre 2023
    expect(result).toMatch(/mercredi 25 octobre 2023/i);
  });

  it("formats a single date correctly in English", () => {
    const datetimes = [{ date: "2023-10-25" }];
    const result = formatDates(datetimes, "en");
    // Wednesday, October 25, 2023
    expect(result).toMatch(/Wednesday, October 25, 2023/i);
  });

  it("formats a single date with time correctly", () => {
    const datetimes = [{ date: "2023-10-25", time: "20:00" }];
    const result = formatDates(datetimes, "fr");
    expect(result).toMatch(/mercredi 25 octobre 2023 - 20:00/i);
  });

  it("formats a date range in the same month correctly in French", () => {
    const datetimes = [
      { date: "2023-10-25" },
      { date: "2023-10-26" },
      { date: "2023-10-27" },
    ];
    const result = formatDates(datetimes, "fr");
    // du 25 au 27 octobre 2023
    expect(result).toBe("du 25 au 27 octobre 2023");
  });

  it("formats a date range in the same month correctly in English", () => {
    const datetimes = [
      { date: "2023-10-25" },
      { date: "2023-10-26" },
      { date: "2023-10-27" },
    ];
    const result = formatDates(datetimes, "en");
    // from 25 to 27 October 2023
    expect(result).toBe("from 25 to 27 October 2023");
  });

  it("formats a date range in different months correctly in French", () => {
    const datetimes = [{ date: "2023-10-31" }, { date: "2023-11-02" }];
    const result = formatDates(datetimes, "fr");
    // du mardi 31 octobre 2023 au jeudi 2 novembre 2023
    // Note: The implementation uses full date format for different months
    // "du mardi 31 octobre 2023 au jeudi 2 novembre 2023"
    expect(result).toMatch(/du .*31 octobre 2023 au .*2 novembre 2023/i);
  });

  it("formats a date range in different months correctly in English", () => {
    const datetimes = [{ date: "2023-10-31" }, { date: "2023-11-02" }];
    const result = formatDates(datetimes, "en");
    // from Tuesday, October 31, 2023 to Thursday, November 2, 2023
    expect(result).toMatch(
      /from .*October 31, 2023 to .*November 2, 2023/i
    );
  });
});
