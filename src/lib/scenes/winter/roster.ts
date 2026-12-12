/**
 * The Snowdrift Roster: every Creature that can appear in this Scene.
 *
 * A town park on a snowy evening, where the town's snowpeople come out
 * while the room is quiet. Twelve in all, each dressed as something
 * different, and all on offer from the first day.
 *
 * Slugs match the SVG filenames in `./creatures/`, and are unique across
 * every Scene. `width` is against a 1920px-wide Scene. The snowpeople face
 * the class, so none of them turns round to change direction (`flips`).
 * Each file carries a `.wear-shades` group, hidden unless the Scene is shown
 * as the southern hemisphere sees December (`winter/scene.css`).
 */

import type { CreatureDef } from "#lib/scenes/types.ts";

export const WINTER_ROSTER: CreatureDef[] = [
  {
    slug: "snow-snug",
    tier: "common",
    width: 80,
    motion: "bustle",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-floater",
    tier: "common",
    width: 118,
    motion: "aloft",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-party",
    tier: "common",
    width: 84,
    motion: "bounce",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-reader",
    tier: "common",
    width: 72,
    motion: "stroll",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-swimmer",
    tier: "common",
    width: 85,
    motion: "bustle",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-painter",
    tier: "common",
    width: 100,
    motion: "stroll",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-firefighter",
    tier: "uncommon",
    width: 84,
    motion: "stroll",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-chef",
    tier: "uncommon",
    width: 88,
    motion: "stroll",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-doctor",
    tier: "uncommon",
    width: 84,
    motion: "stroll",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-frog",
    tier: "rare",
    width: 134,
    motion: "bounce",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-astronaut",
    tier: "rare",
    width: 84,
    motion: "aloft",
    flips: false,
    parts: ["part-arms"],
  },
  {
    slug: "snow-hero",
    tier: "rare",
    width: 84,
    motion: "swoop",
    flips: false,
    parts: ["part-arms", "part-tail"],
  },
];
