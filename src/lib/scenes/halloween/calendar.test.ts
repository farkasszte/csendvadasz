import { describe, expect, it } from "bun:test";
import {
  isDay,
  localDay,
  NEWCOMERS,
  OPENING_SEVEN,
  unlockedSlugs,
  weekday,
} from "./calendar";

describe("the Hollow's roster", () => {
  it("brings every one of the seventeen on every day of the year", () => {
    const all = [...OPENING_SEVEN, ...NEWCOMERS.map(({ slug }) => slug)];
    expect(all).toHaveLength(17);
    // Nincs nap, amitől függene: a felhozatal minden nap ugyanaz a tizenhét.
    expect(unlockedSlugs()).toEqual(all);
    expect(new Set(unlockedSlugs()).size).toBe(17);
  });

  it("keeps the old unlock days on record, one per school day", () => {
    expect(NEWCOMERS).toHaveLength(10);
    for (const { day } of NEWCOMERS) {
      expect(weekday(day)).toBeGreaterThanOrEqual(1);
      expect(weekday(day)).toBeLessThanOrEqual(5);
    }
    expect(NEWCOMERS.at(-1)?.slug).toBe("jack-o-lantern");
  });

  it("reads the local calendar day, not the UTC one", () => {
    // 11pm on a Friday, local time, is still Friday.
    expect(localDay(new Date(2026, 9, 30, 23, 30))).toBe("2026-10-30");
    expect(localDay(new Date(2026, 10, 1, 0, 5))).toBe("2026-11-01");
  });

  it("accepts only real dates", () => {
    expect(isDay("2026-10-30")).toBe(true);
    expect(isDay("2026-02-30")).toBe(false);
    expect(isDay("30/10/2026")).toBe(false);
    expect(isDay("")).toBe(false);
  });
});
