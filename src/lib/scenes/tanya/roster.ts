/**
 * A Homokháti tanya Rostere: mi jöhet elő a tanyán.
 *
 * A déli homokvidék egy tanyája nyáron: baromfi az udvaron, birka és kecske a
 * legelőn, a bivaly a hogylében, a puli pedig a kapuban. A három, amiért a
 * osztály vár — a vízibivaly, a puli és a racka — a legnagyobb sziluett.
 *
 * A slugok a `./creatures/` fájlnevei. A `width` a szánt szélesség egy 1920
 * px-es színpadon; a legkisebb állat 50 px alá nem megy, mert a vetítőn az
 * apró madár pacni. A `parts` az SVG-ben tényleg szereplő `part-*` osztályok.
 *
 * A földi állatok talpa a viewBox alsó élén van, mert a földi mozgások a doboz
 * alját teszik a talajvonalra. A rét felső éle a háttérben 670 (0,62).
 */

import type { CreatureDef } from "#lib/scenes/types.ts";

export const TANYA_ROSTER: CreatureDef[] = [
  // Gyakori: az udvar népe.
  {
    slug: "hen",
    tier: "common",
    width: 62,
    motion: "scuttle",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "goat",
    tier: "common",
    width: 104,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "goose",
    tier: "common",
    width: 118,
    motion: "trot",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "pigeon",
    tier: "common",
    width: 62,
    motion: "hop",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "cat",
    tier: "common",
    width: 60,
    motion: "scuttle",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "swallow",
    tier: "common",
    width: 48,
    motion: "flit",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "turkey",
    tier: "uncommon",
    width: 112,
    motion: "trot",
    parts: ["part-tail", "part-wings"],
  },
  {
    slug: "pig",
    tier: "uncommon",
    width: 118,
    motion: "scuttle",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "cow",
    tier: "uncommon",
    width: 156,
    motion: "graze",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "horse",
    tier: "uncommon",
    width: 166,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
  // Ritka: amiért várnak.
  {
    slug: "sheep",
    tier: "uncommon",
    width: 118,
    motion: "graze",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "puli",
    tier: "rare",
    width: 96,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
  {
    slug: "water-buffalo",
    tier: "rare",
    width: 210,
    motion: "trot",
    parts: ["part-ears", "part-tail"],
  },
];
