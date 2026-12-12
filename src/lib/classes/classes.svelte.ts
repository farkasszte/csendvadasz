// Csendvadász: a magyar változat módosítása (lásd NOTICE.md)
/**
 * The teacher's Classes, remembered on this computer.
 *
 * Each Class keeps its own animals in every Scene, its own Collection, and
 * its own Notes and Timer, so second period never inherits what third period
 * earned or was told, and Reset only empties the Class on screen. Settings —
 * the microphone, calibration, goal and Arrival Rate — belong to the room,
 * not the class, and stay shared.
 *
 * Everything a Class keeps is stored under its own prefix, so deleting it is
 * a matter of removing every key that starts with it.
 */

import { browser } from "$app/env";
import type { Calibration } from "#lib/audio/calibration.ts";
import { SCENE_IDS } from "#lib/scenes/types.ts";
import { settings } from "#lib/settings/settings.svelte.ts";
import {
  countSeenAnimals,
  decodeBackup,
  encodeBackup,
  makeBackup,
} from "./backup";
import {
  addClass,
  firstClassList,
  parseClassList,
  removeClass,
  renameClass,
  selectClass,
  type ClassList,
} from "./classList";
import {
  buildProgressFile,
  canUndoRestore,
  hasProgress,
  parseCalibration,
  parseSightings,
  type ProgressFile,
} from "./progressFile";

const STORAGE_KEY = "class-noise-level:classes";

/**
 * Everything the Classes kept just before the last restore, so it can be
 * taken back for a little while (`RESTORE_UNDO_MS`). Unlike a backup this is
 * the lot, Notes and Timers included: undoing must leave no trace.
 */
const UNDO_KEY = "class-noise-level:restore-undo";
const ALL_CLASSES = "class-noise-level:class:";

/**
 * Stamped whenever a restore or its undo replaces the Classes, so that this
 * app open in another tab hears of it (a `storage` event) and reloads. Left
 * alone, that tab would write what it still had in memory back over them.
 */
const REPLACED_KEY = "class-noise-level:classes-replaced";

interface RestoreUndo {
  at: number;
  keys: Record<string, string>;
  /** The calibration the restore replaced; absent if it left it alone. */
  calibration?: Calibration | null;
}

function announceReplaced() {
  try {
    localStorage.setItem(REPLACED_KEY, String(Date.now()));
  } catch {
    // The other tab is not told. Nothing here depends on it.
  }
}

if (browser) {
  addEventListener("storage", (event: StorageEvent) => {
    if (event.key === REPLACED_KEY && event.newValue !== null)
      location.reload();
  });
}

/** Every key the Classes own: the list itself, and all each one kept. */
function classKeys(): string[] {
  return Array.from({ length: localStorage.length }, (_, index) =>
    localStorage.key(index),
  ).filter(
    (key): key is string =>
      key === STORAGE_KEY || Boolean(key?.startsWith(ALL_CLASSES)),
  );
}

function loadUndo(): RestoreUndo | null {
  if (!browser) return null;
  try {
    const saved = JSON.parse(localStorage.getItem(UNDO_KEY) ?? "null");
    if (
      saved &&
      typeof saved.at === "number" &&
      saved.keys &&
      typeof saved.keys === "object" &&
      canUndoRestore(saved.at, Date.now())
    )
      return saved;
    // Too old to offer: no reason to keep a copy of everything around.
    localStorage.removeItem(UNDO_KEY);
  } catch {
    // Nothing was kept.
  }
  return null;
}

function prefix(classId: string) {
  return `class-noise-level:class:${classId}:`;
}

function newId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Before there were Classes, the animals and the Collection were kept under
 * un-prefixed keys, and the Notes and Timer were for a while after. They
 * become the Class on screen's, so nothing is lost.
 */
function adoptUnprefixed(classId: string) {
  for (const part of [...SCENE_IDS, "sightings", "notes", "timer"]) {
    const old = `class-noise-level:${part}`;
    const saved = localStorage.getItem(old);
    if (saved === null) continue;
    localStorage.setItem(prefix(classId) + part, saved);
    localStorage.removeItem(old);
  }
}

function load(): ClassList {
  if (!browser) return firstClassList(newId());
  try {
    const saved = parseClassList(
      JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"),
    );
    if (saved) {
      adoptUnprefixed(saved.currentId);
      return saved;
    }
    const list = firstClassList(newId());
    adoptUnprefixed(list.currentId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return list;
  } catch {
    // Browsing privately: one Class for this visit, forgotten on refresh.
    return firstClassList(newId());
  }
}

class Classes {
  #list = $state<ClassList>(load());
  #restoredAt = $state<number | null>(loadUndo()?.at ?? null);

  get all() {
    return this.#list.classes;
  }

  get currentId() {
    return this.#list.currentId;
  }

  get current() {
    return this.all.find((info) => info.id === this.currentId)!;
  }

  /** Where the Class on screen keeps `part` (a Scene's animals, say). */
  storageKey(part: string) {
    return prefix(this.currentId) + part;
  }

  select(id: string) {
    this.#set(selectClass(this.#list, id));
  }

  add(name: string) {
    this.#set(addClass(this.#list, newId(), name));
  }

  rename(id: string, name: string) {
    this.#set(renameClass(this.#list, id, name));
  }

  /** Deletes the Class and everything it kept. There is no undo. */
  remove(id: string) {
    this.#set(removeClass(this.#list, id, newId()));
    if (browser) this.#forget(id);
  }

  /** Every Class and its Collection, as a backup the teacher can keep. */
  exportProgress(): ProgressFile {
    return buildProgressFile(
      this.#list,
      (id) => {
        if (!browser) return {};
        try {
          return parseSightings(
            JSON.parse(localStorage.getItem(prefix(id) + "sightings") ?? "{}"),
          );
        } catch {
          return {};
        }
      },
      new Date(),
      settings.calibration,
    );
  }

  /** Whether there is enough to remind the teacher about (`hasProgress`). */
  get hasProgress(): boolean {
    return hasProgress(this.exportProgress().classes);
  }

  /**
   * Replace the Classes and their Collections with a backup's. A Class that
   * is also in the backup keeps whatever else it had (its Notes, the
   * Creatures out now); one that is not is deleted. All or nothing: false
   * means nothing was changed. The page must reload afterwards, since
   * everything on screen was read from what this replaces.
   */
  restoreProgress(file: ProgressFile): boolean {
    if (!browser) return false;
    const writes: [key: string, value: string][] = [];
    try {
      const undo: RestoreUndo = {
        at: Date.now(),
        keys: Object.fromEntries(
          classKeys().map((key) => [key, localStorage.getItem(key) ?? ""]),
        ),
        ...(file.calibration ? { calibration: settings.calibration } : {}),
      };
      writes.push([UNDO_KEY, JSON.stringify(undo)]);
    } catch {
      return false;
    }
    writes.push(
      [
        STORAGE_KEY,
        JSON.stringify({
          classes: file.classes.map(({ id, name }) => ({ id, name })),
          currentId: file.currentId,
        } satisfies ClassList),
      ],
      ...file.classes.map(({ id, sightings }): [string, string] => [
        prefix(id) + "sightings",
        JSON.stringify(sightings),
      ]),
    );
    const before: [key: string, value: string | null][] = [];
    try {
      for (const [key] of writes) before.push([key, localStorage.getItem(key)]);
      for (const [key, value] of writes) localStorage.setItem(key, value);
    } catch {
      try {
        for (const [key, value] of before) {
          if (value === null) localStorage.removeItem(key);
          else localStorage.setItem(key, value);
        }
      } catch {
        // Storage is gone altogether, so nothing was kept to put back.
      }
      return false;
    }
    const kept = new Set(file.classes.map(({ id }) => id));
    for (const { id } of this.#list.classes) {
      if (!kept.has(id)) this.#forget(id);
    }
    // A backup made before a calibration leaves this computer's alone.
    if (file.calibration) settings.calibration = file.calibration;
    announceReplaced();
    return true;
  }

  /** Whether the last restore can still be taken back, at this moment. */
  canUndoRestore(now: Date | null): boolean {
    return canUndoRestore(this.#restoredAt, now?.getTime() ?? null);
  }

  /**
   * Put back everything the Classes kept before the last restore. False
   * means it was too late or could not be read, and nothing was changed.
   * As with a restore, the page must reload afterwards.
   */
  undoRestore(): boolean {
    if (!browser) return false;
    const undo = loadUndo();
    this.#restoredAt = null;
    if (!undo) return false;
    try {
      for (const key of classKeys()) localStorage.removeItem(key);
      for (const [key, value] of Object.entries(undo.keys)) {
        localStorage.setItem(key, value);
      }
      localStorage.removeItem(UNDO_KEY);
      if (undo.calibration !== undefined)
        settings.calibration = parseCalibration(undo.calibration);
      announceReplaced();
      return true;
    } catch {
      return false;
    }
  }

  #forget(id: string) {
    try {
      const doomed = prefix(id);
      const keys = Array.from({ length: localStorage.length }, (_, index) =>
        localStorage.key(index),
      );
      for (const key of keys) {
        if (key?.startsWith(doomed)) localStorage.removeItem(key);
      }
    } catch {
      // Nothing was saved to remove.
    }
  }

  #set(list: ClassList) {
    this.#list = list;
    if (!browser) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Browsing privately: the Classes still work, just not across a refresh.
    }
  }

  /**
   * Az összes osztály és gyűjtemény egy kódban, hogy másik gépre is átvihető
   * legyen (`backup.ts`). A terem beállításai szándékosan nem kerülnek bele.
   */
  exportCode(): string {
    if (!browser) return "";
    const entries: [string, string][] = [];
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (!key) continue;
        const value = localStorage.getItem(key);
        if (value !== null) entries.push([key, value]);
      }
    } catch {
      // Privát böngészés: üres kód, és a felület jelzi, hogy nem sikerült.
    }
    return encodeBackup(makeBackup(entries));
  }

  /**
   * Kód visszatöltése. `null`, ha a kód nem érvényes. A már meglévő osztályok
   * közül csak azokat írja felül, amelyek azonosítója a kódban is szerepel;
   * a többi érintetlen marad. A hívó tölti újra az oldalt.
   */
  importCode(code: string): { classes: number; animals: number } | null {
    if (!browser) return null;
    const backup = decodeBackup(code);
    if (!backup) return null;
    try {
      for (const [key, value] of Object.entries(backup.entries)) {
        localStorage.setItem(key, value);
      }
    } catch {
      return null;
    }
    return {
      classes: backup.classes.length,
      animals: countSeenAnimals(backup.entries),
    };
  }
}

export const classes = new Classes();
