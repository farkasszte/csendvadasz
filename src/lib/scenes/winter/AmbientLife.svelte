<script lang="ts">
  /**
   * Scenery that is alive but is not a Creature. In the northern look, snow
   * drifts down over the square in two sheets, one far and fine, one near
   * and bigger. In the southern look (December is summer there) the snow
   * stops and the sun is out instead. One penguin keeps the same spot in both:
   * it stands mid-glide on the pond in the north and sits in a swim ring in
   * the bay in the south. It does not move. Present from the first second of every
   * Session, never earned, never counted.
   *
   * The sun is its own piece, not part of the backdrop, and is sized in
   * `wu`, so it stays round when the backdrop stretches for a 4:3 screen.
   */

  // A jelenet a saját, már letöltött rajzát adja át (mint minden jelenetnél).
  let { ambientArt: AMBIENT_ART }: { ambientArt: Record<string, string> } =
    $props();
  import { settings } from "#lib/settings/settings.svelte.ts";
</script>

{#snippet glider(art: string, kind: "skate" | "swim")}
  <div
    class="winter-glider winter-glider-{kind} pointer-events-none absolute"
    style="left:calc(var(--world-left) + 58 * var(--wu)); width:calc(4.4 * var(--wu));"
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html art}
  </div>
{/snippet}

{#if settings.hemisphere === "south"}
  {@render glider(AMBIENT_ART["penguin-swim"], "swim")}
  <div
    class="winter-sun pointer-events-none absolute"
    style="left:calc(var(--world-left) + 75 * var(--wu)); top:1%; width:calc(18.75 * var(--wu));"
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html AMBIENT_ART.sun}
  </div>
{:else}
  {@render glider(AMBIENT_ART["penguin-skate"], "skate")}
  <div class="winter-snow winter-snow-far pointer-events-none absolute"></div>
  <div
    class="winter-snow winter-snow-near pointer-events-none absolute"
    style="z-index:1001;"
  ></div>
{/if}
