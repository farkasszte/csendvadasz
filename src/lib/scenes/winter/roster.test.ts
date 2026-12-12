import { describe, expect, it } from "bun:test";
import { MOTION_PROFILES } from "#lib/scenes/motion.ts";
import { WINTER_ROSTER } from "./roster";

// The files themselves are checked with every other Scene's, in
// `scenes/artwork.test.ts`.
describe("the Snowdrift Roster", () => {
  it("has six Common, three Uncommon and three Rare snowpeople", () => {
    const count = (tier: string) =>
      WINTER_ROSTER.filter((def) => def.tier === tier).length;
    expect([count("common"), count("uncommon"), count("rare")]).toEqual([
      6, 3, 3,
    ]);
  });

  it("keeps its three fliers in the top of the sky", () => {
    const fliers = WINTER_ROSTER.filter(
      (def) => def.motion === "aloft" || def.motion === "swoop",
    );
    expect(fliers.map((def) => def.slug)).toEqual([
      "snow-floater",
      "snow-astronaut",
      "snow-hero",
    ]);
    expect(MOTION_PROFILES.aloft.region.yMax).toBeLessThanOrEqual(0.3);
    expect(MOTION_PROFILES.swoop.region.yMax).toBeLessThanOrEqual(0.3);
  });

  it("keeps everyone else on the open snow, in front of the cabin and lampposts", () => {
    for (const def of WINTER_ROSTER) {
      const profile = MOTION_PROFILES[def.motion];
      if (!profile.ground) continue;
      expect(profile.band?.top).toBeGreaterThan(0.68);
    }
  });

  it("faces every snowperson at the class", () => {
    for (const def of WINTER_ROSTER) expect(def.flips).toBe(false);
  });
});
