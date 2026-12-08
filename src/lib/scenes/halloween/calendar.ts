/**
 * A Halloween-jelenet felhozatala: a hét nyitó állat és a tíz jövevény.
 *
 * A jelenet egész évben elérhető, és a felhozatala **nem naptárfüggő**: mind a
 * tizenhét faj kint van, bármelyik napon. A `day` mező csak azt őrzi, melyik
 * állat melyik napon érkezett volna a régi, fokozatos változatban — a
 * sorrendre a raritás-ellenőrzés épül (`roster.test.ts`).
 *
 * Pure: a naptári napot a hívó adja (`today.svelte.ts`).
 */

/** A hét nyitó állat. Commons, és nem jövevények. */
export const OPENING_SEVEN = [
  "harvest-mouse",
  "garden-spider",
  "toad",
  "brown-bat",
  "crow",
  "barn-owl",
  "black-cat",
];

/** A tíz jövevény, abban a sorrendben, ahogy a régi naptár hozta volna őket. */
export const NEWCOMERS: { day: string; slug: string }[] = [
  { day: "2026-10-19", slug: "little-ghost" },
  { day: "2026-10-20", slug: "cloudy-moon" },
  { day: "2026-10-21", slug: "gourdling" },
  { day: "2026-10-22", slug: "scarecrow" },
  { day: "2026-10-23", slug: "mummy" },
  { day: "2026-10-26", slug: "vampire" },
  { day: "2026-10-27", slug: "gargoyle" },
  { day: "2026-10-28", slug: "howling-wolf" },
  { day: "2026-10-29", slug: "great-boo" },
  { day: "2026-10-30", slug: "jack-o-lantern" },
];

/** A date's local calendar day, as `YYYY-MM-DD`. */
export function localDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** True for a well-formed `YYYY-MM-DD` that is a real date. */
export function isDay(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [y, m, d] = text.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/** Mind a tizenhét faj, minden napon — nincs fokozatos nyitás. */
export function unlockedSlugs(): string[] {
  return [...OPENING_SEVEN, ...NEWCOMERS.map(({ slug }) => slug)];
}

/** Which day of the week a calendar day falls on, 0 for Sunday. */
export function weekday(day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
