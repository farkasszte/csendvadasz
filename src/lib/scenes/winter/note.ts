/**
 * How a Note looks in Snowdrift: a big cloud in the calm middle of
 * the sky, drawn as on the savanna (`savanna/NoteArt.svelte`). The plan's
 * hanging wooden sign is still to be drawn.
 */

import type { NoteLook } from "../index";
import { cloudShape, PEN_COLOURS } from "../noteArt";
import NoteArt from "../savanna/NoteArt.svelte";

export const WINTER_NOTE: NoteLook = {
  Art: NoteArt,
  writing: (width, height) => cloudShape(width, height).writing,
  // A cloud has no frame: its puffs round the words are its border.
  surface: (width, height) => cloudShape(width, height).writing,
  inks: { dark: "#2b2b3a", ...PEN_COLOURS },
  // Above the string lights, clear of the southern sun on its right.
  home: { x: 0.3, y: 0.06, width: 0.4, height: 0.28 },
};
