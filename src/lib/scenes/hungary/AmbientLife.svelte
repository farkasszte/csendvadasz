<script lang="ts">
  // Csendvadász: a magyar változat módosítása (lásd NOTICE.md)
  /**
   * Scenery that is alive but is not a Creature: reeds along the pond and the
   * road, fireflies drifting over the meadow, and a far skein of cranes
   * crossing the sky. Present from the first second of every Session, never
   * earned, never counted.
   *
   * It exists because an empty Scene otherwise reads as "this app is broken"
   * rather than "we have not earned anything yet". Everything here is
   * deliberately subordinate: smaller, muted, lower contrast, and without the
   * signature eye that every Creature has. It is also slow: this runs on a
   * projector all day.
   *
   * The artwork is `src/lib/scenes/hungary/ambient/`; the scatter below is what
   * places it. Positions are fixed rather than random, so the Scene looks the
   * same each time a teacher opens it.
   */

  let { ambientArt }: { ambientArt: Record<string, string> } = $props();

  /** Reeds, rooted on the bottom edge of their own box, sized by width. */
  const reeds = [
    { x: 6, base: 0.5, size: 5.4, layer: 1150, sway: 9, delay: -2 },
    { x: 13.5, base: 1.2, size: 3.6, layer: 1120, sway: 11, delay: -6 },
    { x: 62, base: 0.8, size: 4.6, layer: 1140, sway: 10, delay: -4 },
    { x: 70, base: 2.4, size: 6.2, layer: 1180, sway: 8.5, delay: -1 },
    { x: 88, base: 0.6, size: 4.2, layer: 1160, sway: 12, delay: -7 },
  ];

  /**
   * Fireflies: single dots scattered over the meadow rather than copies of one
   * cluster — an even row of identical groups reads as a pattern, and the gold
   * of a Rare Creature's glow must not be mistaken for scenery. Kept small,
   * low and slow: they sit behind the animals and never pull the eye.
   */
  const fireflies = [
    { x: 9, base: 22, size: 3.2, delay: 0, duration: 15 },
    { x: 17, base: 38, size: 2.6, delay: -6, duration: 19 },
    { x: 26, base: 14, size: 3.6, delay: -2.5, duration: 13 },
    { x: 38, base: 44, size: 2.8, delay: -11, duration: 21 },
    { x: 47, base: 26, size: 3.4, delay: -4, duration: 16 },
    { x: 59, base: 12, size: 2.4, delay: -8, duration: 18 },
    { x: 64, base: 34, size: 3, delay: -1.5, duration: 14 },
    { x: 75, base: 20, size: 3.8, delay: -13, duration: 20 },
    { x: 86, base: 40, size: 2.6, delay: -9, duration: 17 },
  ];
</script>

{#each reeds as reed (reed.x)}
  <div
    class="hungary-reed pointer-events-none absolute"
    style="left:calc(var(--world-left) + {reed.x} * var(--wu)); bottom:{reed.base}%; width:calc({reed.size} * var(--wu)); z-index:{reed.layer}; animation-duration:{reed.sway}s; animation-delay:{reed.delay}s;"
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html ambientArt.reeds}
  </div>
{/each}

{#each fireflies as fly (fly.x)}
  <div
    class="hungary-firefly pointer-events-none absolute"
    style="left:calc(var(--world-left) + {fly.x} * var(--wu)); bottom:{fly.base}%; width:calc({fly.size} * var(--wu)); z-index:820; animation-duration:{fly.duration}s; animation-delay:{fly.delay}s;"
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html ambientArt.fireflies}
  </div>
{/each}

<!-- The crane skein crosses the sky about once every three minutes. -->
<div
  class="hungary-birds pointer-events-none absolute top-[9%] left-0 w-[26%]"
  style="z-index:700;"
>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html ambientArt["far-birds"]}
</div>
