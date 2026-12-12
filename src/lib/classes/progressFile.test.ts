import { describe, expect, it } from "bun:test";
import type { ClassList } from "./classList";
import {
  RESTORE_UNDO_MS,
  backupReminderYear,
  buildProgressFile,
  collectedCount,
  hasProgress,
  canUndoRestore,
  parseProgressFile,
  parseSightings,
  progressFileName,
} from "./progressFile";

const two: ClassList = {
  classes: [
    { id: "a1", name: "Period 2" },
    { id: "b2", name: "" },
  ],
  currentId: "b2",
};

const counts: Record<string, Record<string, number>> = {
  a1: { "savanna:lion": 3, "reef:clownfish": 1 },
};

const now = new Date(2026, 11, 8, 9, 30);

function build() {
  return buildProgressFile(two, (id) => counts[id] ?? {}, now);
}

describe("parseSightings", () => {
  it("keeps only whole, positive counts", () => {
    expect(
      parseSightings({ a: 2, b: 0, c: -1, d: 1.5, e: "3", f: null }),
    ).toEqual({ a: 2 });
  });

  it("makes nothing of what is not a record", () => {
    expect(parseSightings(null)).toEqual({});
    expect(parseSightings([1, 2])).toEqual({});
    expect(parseSightings("x")).toEqual({});
  });
});

describe("a progress file", () => {
  it("comes back exactly as it was saved", () => {
    const file = build();
    expect(parseProgressFile(JSON.stringify(file))).toEqual(file);
  });

  it("holds every Class and what it collected", () => {
    const file = build();
    expect(file.currentId).toBe("b2");
    expect(file.classes).toEqual([
      { id: "a1", name: "Period 2", sightings: counts.a1 },
      { id: "b2", name: "", sightings: {} },
    ]);
  });

  it("is refused when it is not this app's backup", () => {
    expect(parseProgressFile("not json")).toBeNull();
    expect(parseProgressFile("null")).toBeNull();
    expect(parseProgressFile(JSON.stringify({ classes: [] }))).toBeNull();
    expect(
      parseProgressFile(JSON.stringify({ ...build(), format: "other" })),
    ).toBeNull();
    expect(
      parseProgressFile(JSON.stringify({ ...build(), version: 2 })),
    ).toBeNull();
    expect(
      parseProgressFile(JSON.stringify({ ...build(), classes: [] })),
    ).toBeNull();
  });

  it("drops Classes whose id could not be the app's, and repeats", () => {
    const file = parseProgressFile(
      JSON.stringify({
        ...build(),
        currentId: "x:y",
        classes: [
          { id: "x:y", name: "Sneaky" },
          { id: "a1", name: "  Period   2 ", sightings: { "savanna:lion": 2 } },
          { id: "a1", name: "Again" },
        ],
      }),
    );
    expect(file?.classes).toEqual([
      { id: "a1", name: "Period 2", sightings: { "savanna:lion": 2 } },
    ]);
    expect(file?.currentId).toBe("a1");
  });
});

describe("progressFileName", () => {
  it("carries the day it was made", () => {
    expect(progressFileName(now)).toBe("shy-safari-backup-2026-12-08.json");
  });
});

describe("backupReminderYear", () => {
  it("is due from the first of December to Christmas Day", () => {
    expect(backupReminderYear("2026-12-01")).toBe("2026");
    expect(backupReminderYear("2026-12-25")).toBe("2026");
    expect(backupReminderYear("2027-12-08")).toBe("2027");
  });

  it("is not due the rest of the year, or before the day is known", () => {
    expect(backupReminderYear("2026-11-30")).toBeNull();
    expect(backupReminderYear("2026-12-26")).toBeNull();
    expect(backupReminderYear("2027-01-02")).toBeNull();
    expect(backupReminderYear(null)).toBeNull();
  });
});

describe("canUndoRestore", () => {
  it("is open for a little while after a restore", () => {
    expect(canUndoRestore(1_000, 1_000)).toBe(true);
    expect(canUndoRestore(1_000, 1_000 + RESTORE_UNDO_MS - 1)).toBe(true);
  });

  it("closes after that, and was never open without a restore", () => {
    expect(canUndoRestore(1_000, 1_000 + RESTORE_UNDO_MS)).toBe(false);
    expect(canUndoRestore(1_000, 999)).toBe(false);
    expect(canUndoRestore(null, 1_000)).toBe(false);
    expect(canUndoRestore(1_000, null)).toBe(false);
  });
});

describe("the calibration in a backup", () => {
  const calibration = { quiet: 12, talking: 40 };

  it("travels with the file and comes back", () => {
    const file = buildProgressFile(two, () => ({}), now, calibration);
    expect(file.calibration).toEqual(calibration);
    expect(parseProgressFile(JSON.stringify(file))?.calibration).toEqual(
      calibration,
    );
  });

  it("is left out when none was made, and when it is not usable", () => {
    expect("calibration" in build()).toBe(false);
    for (const bad of [null, "x", { quiet: 40, talking: 12 }, { quiet: 1 }]) {
      const parsed = parseProgressFile(
        JSON.stringify({ ...build(), calibration: bad }),
      );
      expect(parsed).not.toBeNull();
      expect("calibration" in parsed!).toBe(false);
    }
  });
});

describe("whether there is enough to remind the teacher about", () => {
  const collected = (count: number) =>
    Object.fromEntries(
      Array.from({ length: count }, (_, index) => [`savanna:c${index}`, 1]),
    );

  it("is not so for one unnamed Class that has collected under ten", () => {
    expect(hasProgress([{ id: "a", name: "", sightings: {} }])).toBe(false);
    expect(hasProgress([{ id: "a", name: "", sightings: collected(9) }])).toBe(
      false,
    );
  });

  it("is so once ten have been collected", () => {
    expect(hasProgress([{ id: "a", name: "", sightings: collected(10) }])).toBe(
      true,
    );
  });

  it("is so once the teacher names a Class or adds another", () => {
    expect(hasProgress([{ id: "a", name: "Room 4", sightings: {} }])).toBe(
      true,
    );
    expect(hasProgress(build().classes)).toBe(true);
  });

  it("counts each different Creature once", () => {
    expect(collectedCount(counts.a1)).toBe(2);
    expect(collectedCount({})).toBe(0);
  });
});

describe("the copy saved just before a restore", () => {
  it("says so in its name", () => {
    expect(progressFileName(now, true)).toBe(
      "shy-safari-backup-2026-12-08-before-restore.json",
    );
  });
});
