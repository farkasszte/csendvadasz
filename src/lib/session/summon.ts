/**
 * Kik hiányoznak a jelenetből — a „Minden állat előhozása" gombhoz.
 *
 * A gomb szándéka: egy pillanatra lássa a tanár a jelenet teljes választékát.
 * Ezért **idempotens**: csak azt hozza be, aki még nincs ott. Enélkül a
 * gomb minden megnyomása egy újabb nyájat tett a képernyőre.
 */

import type { CreatureDef } from "../scenes/types.ts";

export function speciesToSummon(
  roster: CreatureDef[],
  present: string[],
): CreatureDef[] {
  return roster.filter((def) => !present.includes(def.slug));
}
