/**
 * A tanya rajzai, inline SVG-ként. Ugyanaz a minta, mint a magyar tájé
 * (`scenes/hungary/artwork.ts`): a fájlokat beágyazzuk, mert az animációs
 * réteg osztály szerint mozgatja a részeket (`part-tail`, `part-ears`, …), és
 * a CSS nem lát bele egy `<img>`-be. Ezért a rajzokon nincs id, csak a
 * háttér saját `tanya-` előtagú színátmenete.
 *
 * Eager, hogy a lusta kérés ne épp egy érkezés pillanatában landoljon.
 */

const creatureFiles = import.meta.glob("./creatures/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const listeningFiles = import.meta.glob("./listening/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const ambientFiles = import.meta.glob("./ambient/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function bySlug(files: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(files).map(([path, source]) => [
      path.slice(path.lastIndexOf("/") + 1, -".svg".length),
      source,
    ]),
  );
}

export const CREATURE_ART = bySlug(creatureFiles);
export const LISTENING_ART = bySlug(listeningFiles);
export const AMBIENT_ART = bySlug(ambientFiles);
