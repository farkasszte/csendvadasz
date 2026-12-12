/**
 * How snowpeople arrive in Snowdrift: everyone is on offer from the
 * first day, but the square is only open for a few weeks, so the roll is
 * steered towards the full set (`session/fullSet.ts`). Until the Class has
 * collected every snowperson once, none it has collected twice comes again.
 *
 * What a Class has collected is its Collection (`session/sightings.svelte.ts`),
 * so this is per Class, and it survives Reset and a refresh.
 */

import type { CreatureDef } from "#lib/scenes/types.ts";
import { drawTowardsFullSet } from "#lib/session/fullSet.ts";
import { sightings } from "#lib/session/sightings.svelte.ts";

export function everyone(roster: CreatureDef[]): CreatureDef[] {
  return roster;
}

export function drawSnowperson(
  available: CreatureDef[],
  present: string[],
  random: () => number,
): CreatureDef | null {
  return drawTowardsFullSet(
    available,
    present,
    (slug) => sightings.count("winter", slug),
    random,
  );
}
