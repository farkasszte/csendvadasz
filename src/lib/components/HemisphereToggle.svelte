<script lang="ts">
  /**
   * Northern or southern hemisphere, for a Scene that has a southern look
   * (Snowdrift: snow in the north, a beach in the south). A corner
   * switch, not a Setting, so a teacher can flip it without opening a panel.
   * The choice is still remembered with the settings on this computer.
   *
   * One button: a blue and green globe. It is the right way up for the
   * north, and turns over for the south.
   */

  import { t } from "#lib/i18n/index.svelte.ts";
  import { settings } from "#lib/settings/settings.svelte.ts";

  const south = $derived(settings.hemisphere === "south");
  const label = $derived(
    t(`hemisphere.${south ? "south" : "north"}.label` as const),
  );
</script>

<button
  class="grid size-11 place-items-center rounded-full bg-white/95 text-slate-700 shadow-lg hover:bg-white"
  role="switch"
  aria-checked={south}
  aria-label={t("hemisphere.south.label")}
  title={label}
  onclick={() => (settings.hemisphere = south ? "north" : "south")}
>
  <svg
    viewBox="0 0 24 24"
    class="size-8 transition-transform duration-500 ease-in-out motion-reduce:transition-none {south
      ? 'rotate-180'
      : ''}"
    aria-hidden="true"
  >
    <!-- sea, two blobby continents and an island -->
    <circle cx="12" cy="12" r="10" fill="#3aa6d8" />
    <path
      d="M5.6 7.2c1.4-2 4.6-2.8 6.2-1.7 1.1.8.3 2.1-.9 2.7-1 .5-.6 1.9-1.9 2.5-1.5.7-3.2-.1-3.9-1.4-.4-.8-.1-1.5.5-2.1Z"
      fill="#5fc97a"
    />
    <path
      d="M13.4 12.8c1.5-.9 3.9-.5 4.8 1 .8 1.4-.2 3.300-1.500 4.200-1.200.8-2.900.6-3.500-.7-.4-.9.4-1.600.1-2.600-.2-.7-.7-1.400.1-1.900Z"
      fill="#5fc97a"
    />
    <circle cx="8" cy="16.6" r="1.5" fill="#5fc97a" />
  </svg>
</button>
