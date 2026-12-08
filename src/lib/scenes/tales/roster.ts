/**
 * The tales Roster: every Creature that can appear in this Scene.
 *
 * A Hungarian village at the edge of a wood, the world its folk tales are
 * told from: the rooster of the diamond half-penny, the rabbit and the frog
 * of the animal tales, and the gömböc, the little round thing that eats
 * everything it meets. The rest of the Roster — the fox, the wolf, the witch,
 * the devil, the táltos horse and the wondrous stag — is drawn on top of
 * these six.
 *
 * Slugs match the SVG filenames in `./creatures/`, and are specific, so they
 * never meet another Scene's rabbit or fox in the shared name map. `width` is
 * the intended on-screen width against a 1920px-wide Scene. `parts` lists the
 * part-* classes actually present in each file, which the animation layer
 * reads to decide what to move.
 *
 * Ground animals stand with their feet on the bottom edge of their viewBox,
 * because the ground motions put the bottom of the box on the ground line.
 * The Scene is drawn as the savanna is, so its animals walk the meadow with
 * the savanna's motions, on the same stretch of the screen.
 */

import type { CreatureDef } from "#lib/scenes/types.ts";

export const TALES_ROSTER: CreatureDef[] = [
  // Common
  {
    slug: "rooster",
    tier: "common",
    width: 56,
    motion: "trot",
    parts: ["part-tail"],
  },
  {
    slug: "rabbit",
    tier: "common",
    width: 44,
    motion: "hop",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "frog",
    tier: "common",
    width: 38,
    motion: "hop",
    parts: [],
  },
  {
    slug: "mouse",
    tier: "common",
    width: 30,
    motion: "scuttle",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "sparrow",
    tier: "common",
    width: 30,
    motion: "hop",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "gomboc",
    tier: "common",
    width: 52,
    motion: "hop",
    parts: ["part-tail"],
  },
  // Uncommon
  {
    slug: "fox",
    tier: "uncommon",
    width: 80,
    motion: "trot",
    parts: ["part-tail"],
  },
  {
    slug: "wolf",
    tier: "uncommon",
    width: 105,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "bear",
    tier: "uncommon",
    width: 125,
    motion: "trot",
    parts: ["part-ears"],
  },
  {
    slug: "magpie",
    tier: "uncommon",
    width: 44,
    motion: "hop",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "stork",
    tier: "uncommon",
    width: 95,
    motion: "trot",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "witch",
    tier: "uncommon",
    width: 105,
    motion: "hover",
    parts: [],
  },
  {
    slug: "devil",
    tier: "uncommon",
    width: 80,
    motion: "trot",
    parts: ["part-tail"],
  },
  {
    slug: "liderc",
    tier: "uncommon",
    width: 55,
    motion: "hover",
    parts: ["part-pulse"],
  },
  // Rare
  {
    slug: "wondrous-stag",
    tier: "rare",
    width: 210,
    motion: "trot",
    parts: ["part-head", "part-tail"],
  },
  {
    slug: "turul",
    tier: "rare",
    width: 190,
    motion: "soar",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "taltos-horse",
    tier: "rare",
    width: 165,
    motion: "trot",
    parts: ["part-tail", "part-wings"],
  },
];
