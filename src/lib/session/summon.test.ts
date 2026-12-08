import { describe, expect, it } from "bun:test";
import { speciesToSummon } from "./summon.ts";
import type { CreatureDef } from "../scenes/types.ts";

const def = (slug: string): CreatureDef => ({
  slug,
  tier: "common",
  width: 60,
  motion: "hop",
  parts: [],
});

const roster = [def("hen"), def("goat"), def("sheep")];

describe("speciesToSummon", () => {
  it("brings the whole roster into an empty Scene", () => {
    expect(speciesToSummon(roster, []).map((d) => d.slug)).toEqual([
      "hen",
      "goat",
      "sheep",
    ]);
  });

  it("is idempotent: nothing is added twice", () => {
    const present = speciesToSummon(roster, []).map((d) => d.slug);
    expect(speciesToSummon(roster, present)).toEqual([]);
  });

  it("adds only what is missing", () => {
    expect(speciesToSummon(roster, ["sheep"]).map((d) => d.slug)).toEqual([
      "hen",
      "goat",
    ]);
  });

  it("does not care if a species is already there several times", () => {
    expect(
      speciesToSummon(roster, ["hen", "hen", "hen"]).map((d) => d.slug),
    ).toEqual(["goat", "sheep"]);
  });
});
