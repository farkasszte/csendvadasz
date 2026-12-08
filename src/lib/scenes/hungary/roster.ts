/**
 * The Hungarian Roster: every Creature that can appear in this Scene.
 *
 * A Hungarian village edge on a summer afternoon, and the animals a class
 * would meet on a walk out of it: the partridge and the suslik of the puszta,
 * the hare and the mouse of the fields, the stork on the roof, the roe deer at
 * the wood, the bustard on the plain. The three the class waits for are the
 * hunters — the lynx, the white-tailed eagle and the wild boar.
 *
 * Slugs match the SVG filenames in `./creatures/`, and are specific, so they
 * never meet another Scene's rabbit or fox in the shared name map. `width` is
 * the intended on-screen width against a 1920px-wide Scene; the smallest
 * animals are kept at 40px or more, because a mouse drawn true to scale is a
 * smudge on a projector. `parts` lists the part-* classes actually present in
 * each file, which the animation layer reads to decide what to move.
 *
 * Ground animals stand with their feet on the bottom edge of their viewBox,
 * because the ground motions put the bottom of the box on the ground line.
 * The Scene is drawn as the savanna is, so its animals walk the meadow with
 * the savanna's motions, on the same stretch of the screen.
 */

import type { CreatureDef } from "#lib/scenes/types.ts";

export const HUNGARY_ROSTER: CreatureDef[] = [
  // Common
  {
    slug: "partridge",
    tier: "common",
    width: 74,
    motion: "trot",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "rabbit",
    tier: "common",
    width: 72,
    motion: "hop",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "frog",
    tier: "common",
    width: 52,
    motion: "shore",
    parts: [],
  },
  {
    slug: "mouse",
    tier: "common",
    width: 50,
    motion: "scuttle",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "sparrow",
    tier: "common",
    width: 52,
    motion: "flit",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "suslik",
    tier: "common",
    width: 60,
    motion: "hop",
    parts: ["part-ears", "part-tail"],
  },
  // Uncommon
  {
    slug: "fox",
    tier: "uncommon",
    width: 110,
    motion: "trot",
    parts: ["part-tail"],
  },
  {
    slug: "magpie",
    tier: "uncommon",
    width: 70,
    motion: "waft",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "stork",
    tier: "uncommon",
    width: 118,
    motion: "trot",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "roe-deer",
    tier: "uncommon",
    width: 130,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "bustard",
    tier: "uncommon",
    width: 165,
    motion: "trot",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "otter",
    tier: "uncommon",
    width: 105,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "hamster",
    tier: "uncommon",
    width: 66,
    motion: "scuttle",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "lapwing",
    tier: "uncommon",
    width: 66,
    motion: "hop",
    parts: ["part-tail", "part-wings"],
  },
  // Rare: the hunters.
  {
    slug: "lynx",
    tier: "rare",
    width: 165,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "white-tailed-eagle",
    tier: "rare",
    width: 205,
    motion: "soar",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "wolf",
    tier: "rare",
    width: 168,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
];
