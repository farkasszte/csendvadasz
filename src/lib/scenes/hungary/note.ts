/**
 * How a Note looks in the Hungarian Scene: a village signboard in the sky over
 * the road, planed wood in a weathered frame. See `hungary/noteShape.ts`.
 */

import type { NoteLook } from "../index.ts";
import { PEN_COLOURS } from "../noteArt.ts";
import NoteArt from "./NoteArt.svelte";
import { signBoard } from "./noteShape.ts";

export const HUNGARY_NOTE: NoteLook = {
  Art: NoteArt,
  writing: (width, height) => signBoard(width, height).writing,
  // The planed board; the frame round it is the border the teacher grabs.
  surface: (width, height) => signBoard(width, height).surface,
  // A warm walnut brown, so the words read as chalk on old timber.
  inks: { dark: "#3f2a18", ...PEN_COLOURS },
  // High in the sky, clear of the hills and of where the birds cross.
  home: { x: 0.3, y: 0.08, width: 0.4, height: 0.28 },
};
