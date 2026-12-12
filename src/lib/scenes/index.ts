// Csendvadász: a magyar változat módosítása (lásd NOTICE.md)
/**
 * The Scenes a teacher can choose between. Each one brings its own Roster,
 * artwork and Ambient Life; everything else — the Session, the arrival clock,
 * Too Loud — is shared and does not know which Scene is on screen.
 */

import type { Component } from "svelte";
import type { Ink, NoteBox } from "#lib/notes/notes.svelte.ts";
import {
  cloudShape,
  PEN_COLOURS,
  rectOf,
  signShape,
  type Rect,
} from "./noteArt";
import ArcticAmbient from "./arctic/AmbientLife.svelte";
import arcticIcon from "./arctic/icon.svg";
import { ARCTIC_NOTE } from "./arctic/note";
import { ARCTIC_ROSTER } from "./arctic/roster";
import ForestAmbient from "./forest/AmbientLife.svelte";
import { availableToday, drawToday } from "./halloween/arrivals";
import HalloweenAmbient from "./halloween/AmbientLife.svelte";
import halloweenIcon from "./halloween/icon.svg";
import { HALLOWEEN_NOTE } from "./halloween/note";
import { HALLOWEEN_ROSTER } from "./halloween/roster";
import forestIcon from "./forest/icon.svg";
import { FOREST_NOTE } from "./forest/note";
import { FOREST_ROSTER } from "./forest/roster";
import JungleAmbient from "./jungle/AmbientLife.svelte";
import jungleIcon from "./jungle/icon.svg";
import { JUNGLE_NOTE } from "./jungle/note";
import { JUNGLE_ROSTER } from "./jungle/roster";
import WinterAmbient from "./winter/AmbientLife.svelte";
import { drawSnowperson, everyone } from "./winter/arrivals";
import winterIcon from "./winter/icon.svg";
import { WINTER_NOTE } from "./winter/note";
import { WINTER_ROSTER } from "./winter/roster";
import type { DepartureStyle } from "./motion";
import MythicalAmbient from "./mythical/AmbientLife.svelte";
import mythicalIcon from "./mythical/icon.svg";
import { MYTHICAL_NOTE } from "./mythical/note";
import { MYTHICAL_ROSTER } from "./mythical/roster";
import PrehistoricAmbient from "./prehistoric/AmbientLife.svelte";
import prehistoricIcon from "./prehistoric/icon.svg";
import { PREHISTORIC_NOTE } from "./prehistoric/note";
import { PREHISTORIC_ROSTER } from "./prehistoric/roster";
import ReefAmbient from "./reef/AmbientLife.svelte";
import reefIcon from "./reef/icon.svg";
import ReefNoteArt from "./reef/NoteArt.svelte";
import { REEF_ROSTER } from "./reef/roster";
import SavannaAmbient from "./savanna/AmbientLife.svelte";
import savannaIcon from "./savanna/icon.svg";
import SavannaNoteArt from "./savanna/NoteArt.svelte";
import { SAVANNA_ROSTER } from "./savanna/roster";
import SpaceAmbient from "./space/AmbientLife.svelte";
import HungaryAmbient from "./hungary/AmbientLife.svelte";
import tanyaIcon from "./tanya/icon.svg";
import { TANYA_NOTE } from "./tanya/note";
import { TANYA_ROSTER } from "./tanya/roster";
import hungaryIcon from "./hungary/icon.svg";
import { HUNGARY_NOTE } from "./hungary/note";
import { HUNGARY_ROSTER } from "./hungary/roster";
import spaceIcon from "./space/icon.svg";
import { SPACE_NOTE } from "./space/note";
import { SPACE_ROSTER } from "./space/roster";
import type { Arrivals, CreatureDef, SceneId } from "./types";

export type { SceneId };

/** How a Scene draws a Note. See `scenes/noteArt.ts`. */
export interface NoteLook {
  /** Drawn behind the writing, at the Note's size in pixels. */
  Art: Component<{ width: number; height: number }>;
  /** Where the writing fits inside the artwork, in the same pixels. */
  writing: (width: number, height: number) => Rect;
  /**
   * The inside of the artwork, in the same pixels: what the pen draws on.
   * Round it is the artwork's border, a frame or a rim, which is what the
   * teacher grabs to move and resize the Note. It holds the writing.
   */
  surface: (width: number, height: number) => Rect;
  /** The pens, with `dark` chosen to suit the artwork. */
  inks: Record<Ink, string>;
  /** Where a new Note goes, as fractions of the screen. */
  home: NoteBox;
}

export interface SceneDef {
  id: SceneId;
  /** The URL of a small tile picturing the Scene, beside its name in menus. */
  icon: string;
  roster: CreatureDef[];
  /**
   * A rajzok külön töltődnek, jelenetenként: `scenes/art.svelte.ts`. A Roster
   * és a mozgás leírása itt marad, mert azok aprók, és a menük is kellenek
   * hozzájuk, a rajz nélkül is.
   */
  Ambient?: Component<{ ambientArt: Record<string, string> }>;
  /**
   * Far Creatures fade into the water. Right underwater; on open land it
   * just makes a giraffe show through the elephant in front of it.
   */
  depthFade: boolean;
  note: NoteLook;
  /**
   * How Creatures leave when Too Loud makes them Run Away: animals bolt off
   * the edge, while what a telescope picks up fades out into static. Who
   * leaves, and when, is the Session's, and the same in every Scene.
   */
  departure: DepartureStyle;
  /**
   * What Creatures do while Paused. Animals `listen`: they stop and turn to
   * face the class. What a telescope picks up has no face to turn, so in deep
   * space it just `hold`s still where it is, without Too Loud's haze.
   */
  whilePaused: "listen" | "hold";
  /**
   * Only on offer on some days, given as a local `YYYY-MM-DD` or null while
   * the date is not yet known. Left out, a Scene is always on offer.
   */
  openOn?: (day: string | null) => boolean;
  /**
   * Flagged as new on the buttons that open the Scene menus, until the
   * teacher has opened one with this Scene in it (`newScenes.svelte.ts`).
   */
  isNew?: boolean;
  /**
   * A box of the backdrop no ground Creature may stand in, in Scene fractions
   * — the pond in the Hungarian meadow. Its depths are squeezed out of the
   * ground band, so animals keep to the shores instead of wading through.
   */
  keepOut?: { xMin: number; xMax: number; yMin: number; yMax: number };
  /** Who may arrive and how they are chosen, if not a roll of the Roster. */
  arrivals?: Arrivals;
  /**
   * Creatures, by slug, the Scene itself answers to: while one is here the
   * stage carries `data-welcome` (`scenes/welcome.ts`), and the Scene's CSS
   * does the rest. Pumpkin Hollow's patch lights up for Jack O. Lantern.
   */
  welcomes?: string[];
}

export const SCENES: Record<SceneId, SceneDef> = {
  savanna: {
    id: "savanna",
    icon: savannaIcon,
    roster: SAVANNA_ROSTER,
    Ambient: SavannaAmbient,
    depthFade: false,
    // A cloud up in the sky, clear of the sun and of where the animals walk.
    note: {
      Art: SavannaNoteArt,
      writing: (width, height) => cloudShape(width, height).writing,
      // A cloud has no frame: its puffs round the words are its border.
      surface: (width, height) => cloudShape(width, height).writing,
      inks: { dark: "#2b2b3a", ...PEN_COLOURS },
      home: { x: 0.3, y: 0.1, width: 0.4, height: 0.3 },
    },
    departure: "run",
    whilePaused: "listen",
  },
  reef: {
    id: "reef",
    icon: reefIcon,
    roster: REEF_ROSTER,
    Ambient: ReefAmbient,
    depthFade: true,
    // A sign hanging in open water, above the coral.
    note: {
      Art: ReefNoteArt,
      writing: (width, height) => signShape(width, height).writing,
      // The painted board; the wooden frame round it is the border.
      surface: (width, height) => rectOf(signShape(width, height).panel),
      inks: { dark: "#4a2c17", ...PEN_COLOURS },
      home: { x: 0.3, y: 0.14, width: 0.4, height: 0.3 },
    },
    departure: "run",
    whilePaused: "listen",
  },
  space: {
    id: "space",
    icon: spaceIcon,
    roster: SPACE_ROSTER,
    Ambient: SpaceAmbient,
    // Nothing out here is seen through water, and a planet the stars showed
    // through would look like a hologram.
    depthFade: false,
    departure: "fade",
    whilePaused: "hold",
    note: SPACE_NOTE,
  },
  prehistoric: {
    id: "prehistoric",
    icon: prehistoricIcon,
    roster: PREHISTORIC_ROSTER,
    Ambient: PrehistoricAmbient,
    depthFade: false,
    departure: "run",
    whilePaused: "listen",
    note: PREHISTORIC_NOTE,
  },
  forest: {
    id: "forest",
    icon: forestIcon,
    roster: FOREST_ROSTER,
    Ambient: ForestAmbient,
    depthFade: false,
    departure: "run",
    whilePaused: "listen",
    note: FOREST_NOTE,
  },
  jungle: {
    id: "jungle",
    icon: jungleIcon,
    roster: JUNGLE_ROSTER,
    Ambient: JungleAmbient,
    depthFade: false,
    departure: "run",
    whilePaused: "listen",
    note: JUNGLE_NOTE,
  },
  arctic: {
    id: "arctic",
    icon: arcticIcon,
    roster: ARCTIC_ROSTER,
    Ambient: ArcticAmbient,
    // Open air over the ice, as on the savanna.
    depthFade: false,
    departure: "run",
    whilePaused: "listen",
    note: ARCTIC_NOTE,
  },
  mythical: {
    id: "mythical",
    icon: mythicalIcon,
    roster: MYTHICAL_ROSTER,
    Ambient: MythicalAmbient,
    // Nyílt ég a rét fölött, mint a szavannán.
    depthFade: false,
    departure: "run",
    whilePaused: "listen",
    note: MYTHICAL_NOTE,
    isNew: true,
  },
  hungary: {
    id: "hungary",
    icon: hungaryIcon,
    roster: HUNGARY_ROSTER,
    Ambient: HungaryAmbient,
    // Nyílt rét a falu és az erdő között, mint a szavannán.
    depthFade: false,
    departure: "run",
    whilePaused: "listen",
    note: HUNGARY_NOTE,
    // A rét járható része a tó innenső partjától indul. A tó és a fölötte lévő
    // sáv díszlet: a horizont (0,648) fölött nincs talaj, ezért az ott álló
    // állat a levegőben lógna, a tó tetején pedig a vízen járna.
    keepOut: { xMin: 0, xMax: 1, yMin: 0.62, yMax: 0.762 },
    isNew: true,
  },
  tanya: {
    id: "tanya",
    icon: tanyaIcon,
    roster: TANYA_ROSTER,
    // Száraz, homokos legelő: nincs víz, amibe a mélység belelógna.
    depthFade: false,
    departure: "run",
    whilePaused: "listen",
    note: TANYA_NOTE,
    isNew: true,
  },
  winter: {
    id: "winter",
    icon: winterIcon,
    roster: WINTER_ROSTER,
    Ambient: WinterAmbient,
    depthFade: false,
    departure: "run",
    // A hóemberek már a terem felé állnak, ezért csak megállnak.
    whilePaused: "listen",
    note: WINTER_NOTE,
    isNew: true,
    // A teljes készlet felé terel, hogy a figura-választék összeálljon (fullSet.ts).
    arrivals: { available: everyone, draw: drawSnowperson },
  },
  halloween: {
    id: "halloween",
    icon: halloweenIcon,
    roster: HALLOWEEN_ROSTER,
    Ambient: HalloweenAmbient,
    depthFade: false,
    // The animals run; the ghosts fade away (`CreatureDef.departure`).
    departure: "run",
    whilePaused: "listen",
    note: HALLOWEEN_NOTE,
    // Egész évben elérhető: a naptár csak azt szabja meg, melyik jövevény
    // érkezhet meg, nem azt, hogy a jelenet látszik-e.
    arrivals: { available: availableToday, draw: drawToday },
    // The finale: every jack-o'-lantern flares and the moon brightens as he
    // comes, and the patch stays lit warmer while he's here (entrance.css).
    welcomes: ["jack-o-lantern"],
  },
};

/** Whether a Scene is on offer on a given day (null: not known yet). */
export function isAvailable(id: SceneId, day: string | null): boolean {
  return SCENES[id].openOn?.(day) ?? true;
}

/**
 * The Scenes on offer on a given day, for every menu that lists them. Those
 * only on offer for a while come first, so they are not missed while they
 * last.
 */
export function availableScenes(day: string | null): SceneDef[] {
  const scenes = Object.values(SCENES).filter((scene) =>
    isAvailable(scene.id, day),
  );
  return [
    ...scenes.filter((scene) => scene.openOn),
    ...scenes.filter((scene) => !scene.openOn),
  ];
}
