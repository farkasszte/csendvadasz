/**
 * Hogyan néz ki a Note a tanyán: meszelt deszkatábla a levegőben, zöldre mázolt
 * kerettel. A geometriát a `tanya/noteShape.ts` adja.
 */

import type { NoteLook } from "../index.ts";
import { PEN_COLOURS } from "../noteArt.ts";
import NoteArt from "./NoteArt.svelte";
import { tanyaBoard } from "./noteShape.ts";

export const TANYA_NOTE: NoteLook = {
  Art: NoteArt,
  writing: (width, height) => tanyaBoard(width, height).writing,
  // A meszelt deszka; a keret a fogantyú, amivel a tanár húzza.
  surface: (width, height) => tanyaBoard(width, height).surface,
  // Mélyzöld tinta, hogy a krétaszerű írás olvasható legyen a meszelt deszkán.
  inks: { dark: "#20361f", ...PEN_COLOURS },
  // A levegőben, a ház fölött, a madarak járásától távol.
  home: { x: 0.28, y: 0.07, width: 0.44, height: 0.27 },
};
