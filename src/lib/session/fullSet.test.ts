import { describe, expect, it } from "bun:test";
import type { CreatureDef } from "#lib/scenes/types.ts";
import { WINTER_ROSTER } from "#lib/scenes/winter/roster.ts";
import { REPEATS_BEFORE_FULL_SET, drawTowardsFullSet } from "./fullSet";

/** A repeatable random source, so a failure can be run again. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/** Collect `arrivals` Creatures, none staying on screen, and count them. */
function collect(roster: CreatureDef[], arrivals: number, seed: number) {
  const counts: Record<string, number> = {};
  const random = seeded(seed);
  const order: string[] = [];
  for (let index = 0; index < arrivals; index += 1) {
    const def = drawTowardsFullSet(
      roster,
      [],
      (slug) => counts[slug] ?? 0,
      random,
    );
    if (!def) break;
    counts[def.slug] = (counts[def.slug] ?? 0) + 1;
    order.push(def.slug);
  }
  return { counts, order };
}

describe("drawTowardsFullSet", () => {
  const most = REPEATS_BEFORE_FULL_SET * (WINTER_ROSTER.length - 1) + 1;

  it("completes the set within two of each of the others, plus one", () => {
    for (let seed = 1; seed <= 300; seed += 1) {
      const { counts } = collect(WINTER_ROSTER, most, seed);
      expect(Object.keys(counts)).toHaveLength(WINTER_ROSTER.length);
    }
  });

  it("never brings a third of anyone while someone is missing", () => {
    for (let seed = 1; seed <= 300; seed += 1) {
      const counts: Record<string, number> = {};
      for (const slug of collect(WINTER_ROSTER, most, seed).order) {
        const missing = WINTER_ROSTER.some((def) => !counts[def.slug]);
        counts[slug] = (counts[slug] ?? 0) + 1;
        if (missing) {
          expect(counts[slug]).toBeLessThanOrEqual(REPEATS_BEFORE_FULL_SET);
        }
      }
    }
  });

  it("rolls freely once the set is complete", () => {
    const { counts } = collect(WINTER_ROSTER, 400, 7);
    expect(Math.max(...Object.values(counts))).toBeGreaterThan(
      REPEATS_BEFORE_FULL_SET,
    );
  });

  it("still brings someone if all who are wanted cannot come", () => {
    // The one missing is a Rare, and Rares come once: here it is taken as
    // present, so the roll falls back to the rest.
    const [first, second] = WINTER_ROSTER.filter((def) => def.tier === "rare");
    const def = drawTowardsFullSet(
      WINTER_ROSTER,
      [first.slug, second.slug],
      (slug) => (slug === first.slug || slug === second.slug ? 0 : 5),
      seeded(3),
    );
    expect(def).not.toBeNull();
  });
});
