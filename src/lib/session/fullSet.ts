/**
 * Arrivals that steer a Class towards the full set, for a Scene that is
 * only open for a while (Snowdrift, `scenes/winter/arrivals.ts`).
 *
 * Arrivals are normally a weighted roll (`roll.ts`), and a roll can keep
 * handing a class the same Common faces while a Rare never shows. Here, until
 * the Class has collected every Creature at least once, one it has already
 * collected twice sits out. The roll is otherwise untouched, so which
 * Creature comes next is still a surprise, but the set is certain to be
 * complete within two arrivals of each of the others, plus one.
 *
 * Once the set is complete the Scene rolls like any other.
 *
 * Pure: the caller says how many times the Class has collected each
 * Creature and supplies the random source.
 */

import type { CreatureDef } from "#lib/scenes/types.ts";
import { rollCreature } from "./roll";

/** How many times a Creature may be collected while others are missing. */
export const REPEATS_BEFORE_FULL_SET = 2;

export function drawTowardsFullSet(
  available: CreatureDef[],
  present: string[],
  collected: (slug: string) => number,
  random: () => number,
): CreatureDef | null {
  const complete = available.every((def) => collected(def.slug) > 0);
  if (complete) return rollCreature(available, present, random);
  const wanted = available.filter(
    (def) => collected(def.slug) < REPEATS_BEFORE_FULL_SET,
  );
  return (
    rollCreature(wanted, present, random) ??
    rollCreature(available, present, random)
  );
}
